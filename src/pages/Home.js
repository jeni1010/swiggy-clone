import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { restaurantService } from '../services/restaurantService';
import { useOffers } from '../context/OffersContext';
import './Home.css';

const Home = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const { availableOffers, claimOffer } = useOffers();

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const data = await restaurantService.getAllRestaurants();
        setRestaurants(data);
      } catch (error) {
        console.error('Error fetching restaurants:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, []);

  const featuredRestaurants = restaurants.slice(0, 6);

  const handleClaimOffer = (offerCode) => {
    const claimed = claimOffer(offerCode);
    if (claimed) {
      alert(`Offer claimed! Use code: ${offerCode}`);
    } else {
      alert('Offer already claimed');
    }
  };

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Delicious Food Delivered To You</h1>
          <p>Discover the best restaurants in your area and get food delivered fast</p>
          <div className="search-box">
            <input
              type="text"
              placeholder="Search for restaurants or food..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <Link 
              to={`/restaurants?search=${searchTerm}`} 
              className="btn btn-primary search-btn"
            >
              Search
            </Link>
          </div>
        </div>
      </section>

      <section className="special-offers">
        <div className="container">
          <div className="offers-header">
            <h2>Special Offers</h2>
            <p>Limited time deals</p>
          </div>
          <div className="offers-grid">
            {availableOffers.slice(0, 3).map(offer => (
              <div key={offer.id} className="offer-card">
                <div className="offer-content">
                  <div className="offer-title-section">
                    <h3>{offer.title}</h3>
                    <span className="offer-badge">Limited Time</span>
                  </div>
                  <p className="offer-description">{offer.description}</p>
                  <div className="offer-details">
                    <span className="offer-code">Code: {offer.code}</span>
                    <span className="min-order">Min. order: ₹{offer.minOrderValue}</span>
                  </div>
                  <button 
                    onClick={() => handleClaimOffer(offer.code)}
                    className="btn btn-primary claim-btn"
                  >
                    Claim Offer
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="featured-restaurants">
        <div className="container">
          <h2>Featured Restaurants</h2>
          {loading ? (
            <div className="loading">Loading restaurants...</div>
          ) : (
            <div className="restaurants-grid">
              {featuredRestaurants.map(restaurant => (
                <Link 
                  key={restaurant._id} 
                  to={`/restaurant/${restaurant._id}`}
                  className="restaurant-card"
                >
                  <div className="restaurant-image">
                    <img 
                      src={restaurant.images?.[0] || '/api/placeholder/300/200'} 
                      alt={restaurant.name}
                    />
                  </div>
                  <div className="restaurant-info">
                    <h3>{restaurant.name}</h3>
                    <p className="cuisine">{restaurant.cuisine?.join(', ')}</p>
                    <div className="restaurant-meta">
                      <span className="rating">⭐ {restaurant.rating}</span>
                      <span>{restaurant.deliveryTime}</span>
                      <span>₹{restaurant.costForTwo} for two</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2>Why Choose OnMyPlate?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🚚</div>
              <h3>Fast Delivery</h3>
              <p>Get your food delivered in 30 minutes or less</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🍽️</div>
              <h3>Fresh Food</h3>
              <p>100% fresh and hygienically prepared food</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Best Prices</h3>
              <p>Great deals and discounts on every order</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;