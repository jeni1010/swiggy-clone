import React, { useState, useEffect} from 'react';
import { useParams } from 'react-router-dom';
import { restaurantService } from '../services/restaurantService';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './RestaurantDetail.css';

const RestaurantDetail = () => {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  
  const { addToCart, items, updateQuantity } = useCart();
  const { user } = useAuth();

  useEffect(() => {
    const fetchRestaurantData = async () => {
      try {
        setLoading(true);
        const [restaurantData, menuData] = await Promise.all([
          restaurantService.getRestaurantById(id),
          restaurantService.getRestaurantMenu(id)
        ]);
        
        setRestaurant(restaurantData);
        setMenuItems(menuData);
      } catch (err) {
        setError('Failed to load restaurant details');
        console.error('Error fetching restaurant:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurantData();
  }, [id]);

  const getItemQuantity = (itemId) => {
    const item = items.find(item => item.menuItem === itemId);
    return item ? item.quantity : 0;
  };

  const categories = [...new Set(menuItems.map(item => item.category))];
  const filteredItems = activeCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  const handleAddToCart = (item) => {
    if (!user) {
      alert('Please login to add items to cart');
      return;
    }
    addToCart({
      menuItem: item._id,
      name: item.name,
      price: item.price,
      specialInstructions: ''
    }, restaurant);
  };

  if (loading) {
    return (
      <div className="restaurant-detail-container">
        <div className="container">
          <div className="loading">Loading restaurant details...</div>
        </div>
      </div>
    );
  }

  if (error || !restaurant) {
    return (
      <div className="restaurant-detail-container">
        <div className="container">
          <div className="error-message">
            {error || 'Restaurant not found'}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="restaurant-detail-container">
      <div className="restaurant-header">
        <div className="restaurant-hero">
          <div className="restaurant-image">
            <img 
              src={restaurant.images?.[0] || '/api/placeholder/400/250'} 
              alt={restaurant.name}
            />
          </div>
          <div className="restaurant-info">
            <h1>{restaurant.name}</h1>
            <p className="restaurant-cuisine">{restaurant.cuisine?.join(', ')}</p>
            <p className="restaurant-description">{restaurant.description}</p>
            
            <div className="restaurant-meta">
              <div className="meta-item">
                <span className="rating">⭐ {restaurant.rating}</span>
                <span>({restaurant.reviewCount} reviews)</span>
              </div>
              <div className="meta-item">
                <span>🕒 {restaurant.deliveryTime}</span>
              </div>
              <div className="meta-item">
                <span>💰 ₹{restaurant.costForTwo} for two</span>
              </div>
              <div className="meta-item">
                <span>🚚 ₹{restaurant.deliveryFee} delivery fee</span>
              </div>
            </div>

            <div className="restaurant-address">
              <strong>Address:</strong> {restaurant.address?.street}, {restaurant.address?.city}
            </div>

            <div className="opening-hours">
              <strong>Opening Hours:</strong> {restaurant.openingHours?.opening} - {restaurant.openingHours?.closing}
            </div>
          </div>
        </div>
      </div>

      <div className="menu-container">
        <div className="menu-sidebar">
          <h3>Categories</h3>
          <div className="category-list">
            <button 
              className={`category-btn ${activeCategory === 'all' ? 'active' : ''}`}
              onClick={() => setActiveCategory('all')}
            >
              All Items
            </button>
            {categories.map(category => (
              <button
                key={category}
                className={`category-btn ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="menu-content">
          <h2>Menu</h2>
          {filteredItems.length === 0 ? (
            <div className="no-items">No items found in this category</div>
          ) : (
            <div className="menu-items">
              {filteredItems.map(item => {
                const quantity = getItemQuantity(item._id);
                return (
                  <div key={item._id} className="menu-item">
                    <div className="item-info">
                      <div className="item-header">
                        <h3 className="item-name">
                          {item.isVeg ? '🟢' : '🔴'} {item.name}
                        </h3>
                        <span className="item-price">₹{item.price}</span>
                      </div>
                      <p className="item-description">{item.description}</p>
                      <div className="item-meta">
                        <span className="prep-time">⏱️ {item.preparationTime} min</span>
                        {!item.isAvailable && (
                          <span className="out-of-stock">Out of Stock</span>
                        )}
                      </div>
                    </div>
                    
                    <div className="item-actions">
                      {item.isAvailable ? (
                        quantity === 0 ? (
                          <button 
                            className="btn btn-primary add-btn"
                            onClick={() => handleAddToCart(item)}
                          >
                            Add +
                          </button>
                        ) : (
                          <div className="quantity-controls">
                            <button 
                              className="quantity-btn"
                              onClick={() => updateQuantity(item._id, quantity - 1)}
                            >
                              -
                            </button>
                            <span className="quantity">{quantity}</span>
                            <button 
                              className="quantity-btn"
                              onClick={() => updateQuantity(item._id, quantity + 1)}
                            >
                              +
                            </button>
                          </div>
                        )
                      ) : (
                        <button className="btn btn-outline" disabled>
                          Unavailable
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RestaurantDetail;