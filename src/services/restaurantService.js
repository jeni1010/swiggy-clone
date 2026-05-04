import API from './api';

export const restaurantService = {
  getAllRestaurants: async (filters = {}) => {
    const response = await API.get('/restaurants', { params: filters });
    return response.data;
  },

  getRestaurantById: async (id) => {
    const response = await API.get(`/restaurants/${id}`);
    return response.data;
  },

  getRestaurantMenu: async (restaurantId) => {
    const response = await API.get(`/restaurants/${restaurantId}/menu`);
    return response.data;
  }
};