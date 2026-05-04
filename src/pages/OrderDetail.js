import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { orderService } from '../services/orderService';
import './OrderDetail.css';

const OrderDetail = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const data = await orderService.getOrderById(id);
        setOrder(data);
      } catch (err) {
        setError('Failed to load order details');
        console.error('Error fetching order:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id]);



  const getStatusSteps = (currentStatus) => {
    const steps = [
      { status: 'placed', label: 'Order Placed' },
      { status: 'confirmed', label: 'Confirmed' },
      { status: 'preparing', label: 'Preparing' },
      { status: 'out_for_delivery', label: 'Out for Delivery' },
      { status: 'delivered', label: 'Delivered' }
    ];
    
    const currentIndex = steps.findIndex(step => step.status === currentStatus);
    
    return steps.map((step, index) => ({
      ...step,
      completed: index <= currentIndex,
      current: index === currentIndex
    }));
  };

  if (loading) {
    return (
      <div className="order-detail-container">
        <div className="container">
          <div className="loading">Loading order details...</div>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="order-detail-container">
        <div className="container">
          <div className="error-message">
            {error || 'Order not found'}
            <Link to="/my-orders" className="btn btn-primary" style={{marginTop: '15px'}}>
              Back to Orders
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const statusSteps = getStatusSteps(order.orderStatus);

  return (
    <div className="order-detail-container">
      <div className="container">
        <div className="order-detail-header">
          <Link to="/my-orders" className="back-link">← Back to Orders</Link>
          <h1>Order #{order.orderId}</h1>
          <p>Placed on {new Date(order.createdAt).toLocaleDateString()}</p>
        </div>

        <div className="status-timeline">
          {statusSteps.map((step, index) => (
            <div key={step.status} className={`timeline-step ${step.completed ? 'completed' : ''} ${step.current ? 'current' : ''}`}>
              <div className="step-indicator">
                {step.completed ? '✓' : index + 1}
              </div>
              <div className="step-label">{step.label}</div>
              {index < statusSteps.length - 1 && <div className="step-connector"></div>}
            </div>
          ))}
        </div>

        <div className="order-detail-content">
          <div className="order-summary-card">
            <h3>Order Summary</h3>
            <div className="restaurant-info">
              <h4>{order.restaurant?.name}</h4>
              <p>{order.restaurant?.address?.street}, {order.restaurant?.address?.city}</p>
              <p>📞 {order.restaurant?.contact?.phone}</p>
            </div>

            <div className="order-items">
              <h4>Items</h4>
              {order.items.map((item, index) => (
                <div key={index} className="order-item">
                  <div className="item-info">
                    <span className="item-quantity">{item.quantity}x</span>
                    <span className="item-name">{item.name}</span>
                  </div>
                  <span className="item-price">₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>

            <div className="price-breakdown">
              <div className="price-row">
                <span>Subtotal</span>
                <span>₹{order.totalAmount}</span>
              </div>
              <div className="price-row">
                <span>Delivery Fee</span>
                <span>₹{order.deliveryFee}</span>
              </div>
              <div className="price-row">
                <span>Tax</span>
                <span>₹{order.taxAmount}</span>
              </div>
              {order.discountAmount > 0 && (
                <div className="price-row discount">
                  <span>Discount</span>
                  <span>-₹{order.discountAmount}</span>
                </div>
              )}
              <div className="price-divider"></div>
              <div className="price-row total">
                <span>Total Amount</span>
                <span>₹{order.finalAmount}</span>
              </div>
            </div>
          </div>

          <div className="delivery-info-card">
            <h3>Delivery Information</h3>
            <div className="info-section">
              <h4>Delivery Address</h4>
              <p>{order.deliveryAddress}</p>
            </div>
            
            <div className="info-section">
              <h4>Payment Method</h4>
              <p>{order.paymentMethod.toUpperCase()}</p>
            </div>
            
            <div className="info-section">
              <h4>Payment Status</h4>
              <p className={`payment-status ${order.paymentStatus}`}>
                {order.paymentStatus.toUpperCase()}
              </p>
            </div>

            {order.deliveryInstructions && (
              <div className="info-section">
                <h4>Special Instructions</h4>
                <p>{order.deliveryInstructions}</p>
              </div>
            )}

            {order.estimatedDelivery && (
              <div className="info-section">
                <h4>Estimated Delivery</h4>
                <p>{new Date(order.estimatedDelivery).toLocaleString()}</p>
              </div>
            )}
          </div>
        </div>

        {order.orderStatus === 'placed' && (
          <div className="order-actions">
            <button className="btn btn-outline cancel-order-btn">
              Cancel Order
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderDetail;