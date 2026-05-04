import React, { useState, useEffect} from 'react';
import { useAuth } from '../context/AuthContext';
import { orderService } from '../services/orderService';
import './Profile.css';

const Profile = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await orderService.getUserOrders();
        setOrders(data);
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchOrders();
    }
  }, [user]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered': return 'status-delivered';
      case 'out_for_delivery': return 'status-out-for-delivery';
      case 'preparing': return 'status-preparing';
      case 'confirmed': return 'status-confirmed';
      case 'cancelled': return 'status-cancelled';
      default: return 'status-placed';
    }
  };

  if (!user) {
    return <div className="loading">Please log in to view your profile</div>;
  }

  return (
    <div className="profile-container">
      <div className="container">
        <div className="profile-header">
          <div className="profile-avatar">
            {user.name?.charAt(0).toUpperCase()}
          </div>
          <h1>{user.name}</h1>
          <p>{user.email}</p>
        </div>

        <div className="profile-content">
          <div className="profile-section">
            <h2>Personal Information</h2>
            <div className="info-grid">
              <div className="info-item">
                <label>Full Name</label>
                <div className="info-value">{user.name}</div>
              </div>
              <div className="info-item">
                <label>Email</label>
                <div className="info-value">{user.email}</div>
              </div>
              <div className="info-item">
                <label>Phone</label>
                <div className="info-value">{user.phone}</div>
              </div>
              <div className="info-item">
                <label>Member Since</label>
                <div className="info-value">
                  {new Date(user.createdAt).toLocaleDateString()}
                </div>
              </div>
            </div>
          </div>

          <div className="profile-section">
            <h2>Order History</h2>
            {loading ? (
              <div className="loading">Loading orders...</div>
            ) : orders.length === 0 ? (
              <div className="no-orders">
                <h3>No orders yet</h3>
                <p>Your order history will appear here</p>
              </div>
            ) : (
              <div className="orders-list">
                {orders.map(order => (
                  <div key={order._id} className="order-card">
                    <div className="order-header">
                      <div>
                        <span className="order-id">Order #{order.orderId}</span>
                        <span className="order-date">
                          • {new Date(order.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <div className={`order-status ${getStatusColor(order.orderStatus)}`}>
                        {order.orderStatus.replace(/_/g, ' ').toUpperCase()}
                      </div>
                    </div>
                    
                    <div className="order-restaurant">
                      {order.restaurant?.name}
                    </div>
                    
                    <div className="order-items">
                      {order.items.slice(0, 2).map((item, index) => (
                        <div key={index} className="order-item">
                          <span>{item.quantity}x {item.name}</span>
                          <span>₹{item.price * item.quantity}</span>
                        </div>
                      ))}
                      {order.items.length > 2 && (
                        <div className="more-items">
                          +{order.items.length - 2} more items
                        </div>
                      )}
                    </div>
                    
                    <div className="order-footer">
                      <div className="order-total">
                        Total: ₹{order.finalAmount}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;