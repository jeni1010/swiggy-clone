import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { restaurantService } from '../services/restaurantService';
import './Restaurants.css';

const Restaurants = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    cuisine: searchParams.get('cuisine') || '',
    minRating: searchParams.get('minRating') || '',
    search: searchParams.get('search') || ''
  });

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        setLoading(true);
        const data = await restaurantService.getAllRestaurants(filters);
        setRestaurants(data);
      } catch (error) {
        console.error('Error fetching restaurants:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, [filters]);

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    
    const params = new URLSearchParams();
    Object.entries(newFilters).forEach(([k, v]) => {
      if (v) params.set(k, v);
    });
    setSearchParams(params);
  };

  const cuisines = ['Indian', 'Chinese', 'Italian', 'American', 'Mexican', 'Thai'];

  return (
    <div className="restaurants-page">
      <div className="container">
        <div className="page-header">
          <h1>All Restaurants</h1>
          <p>Discover amazing food from top restaurants</p>
        </div>

        <div className="filters">
          <div className="filter-group">
            <label>Cuisine:</label>
            <select 
              value={filters.cuisine} 
              onChange={(e) => handleFilterChange('cuisine', e.target.value)}
              className="filter-select"
            >
              <option value="">All Cuisines</option>
              {cuisines.map(cuisine => (
                <option key={cuisine} value={cuisine}>{cuisine}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Minimum Rating:</label>
            <select 
              value={filters.minRating} 
              onChange={(e) => handleFilterChange('minRating', e.target.value)}
              className="filter-select"
            >
              <option value="">Any Rating</option>
              <option value="4">4+ Stars</option>
              <option value="3">3+ Stars</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Search:</label>
            <input
              type="text"
              placeholder="Search restaurants..."
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              className="filter-input"
            />
          </div>
        </div>

        {loading ? (
          <div className="loading">Loading restaurants...</div>
        ) : restaurants.length === 0 ? (
          <div className="no-results">
            <h3>No restaurants found</h3>
            <p>Try adjusting your filters or search term</p>
          </div>
        ) : (
          <div className="restaurants-grid">
            {restaurants.map(restaurant => (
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
                  <p className="description">{restaurant.description}</p>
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
    </div>
  );
};

export default Restaurants;