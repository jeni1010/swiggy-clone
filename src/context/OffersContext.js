import React, { createContext, useState, useContext } from 'react';

const OffersContext = createContext();

export const useOffers = () => {
  const context = useContext(OffersContext);
  if (!context) {
    throw new Error('useOffers must be used within an OffersProvider');
  }
  return context;
};

export const OffersProvider = ({ children }) => {
  const [availableOffers] = useState([
    {
      id: 1,
      code: 'WELCOME50',
      title: 'Welcome Offer',
      description: 'Get ₹50 off on your first order',
      discountType: 'fixed',
      discountValue: 50,
      minOrderValue: 299,
      maxDiscount: 50,
      category: 'all',
      isActive: true,
      icon: '🎉',
      image: '🌟',
      badge: 'NEW',
      color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      urgency: '🔥 Limited Time'
    },
    {
      id: 2,
      code: 'BURGER100',
      title: 'Burger Special',
      description: 'Get ₹100 off on burger orders above ₹499',
      discountType: 'fixed',
      discountValue: 100,
      minOrderValue: 499,
      maxDiscount: 100,
      category: 'burgers',
      isActive: true,
      icon: '🍔',
      image: '🔥',
      badge: 'POPULAR',
      color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      urgency: '⏰ Ending Soon'
    },
    {
      id: 3,
      code: 'FREEDEL',
      title: 'Free Delivery',
      description: 'Free delivery on orders above ₹299',
      discountType: 'delivery',
      discountValue: 100,
      minOrderValue: 299,
      maxDiscount: 40,
      category: 'all',
      isActive: true,
      icon: '🚚',
      image: '📦',
      badge: 'FREE',
      color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      urgency: '⚡ Limited Stock'
    },
    {
      id: 4,
      code: 'PIZZA25',
      title: 'Pizza Deal',
      description: '25% off on all pizzas',
      discountType: 'percentage',
      discountValue: 25,
      minOrderValue: 399,
      maxDiscount: 150,
      category: 'pizzas',
      isActive: true,
      icon: '🍕',
      image: '🎯',
      badge: 'HOT',
      color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      urgency: '🔥 Today Only'
    },
    {
      id: 5,
      code: 'DESSERT30',
      title: 'Sweet Treat',
      description: '30% off on all desserts',
      discountType: 'percentage',
      discountValue: 30,
      minOrderValue: 199,
      maxDiscount: 100,
      category: 'desserts',
      isActive: true,
      icon: '🍰',
      image: '❤️',
      badge: 'SWEET',
      color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      urgency: '🎁 Special Offer'
    },
    {
      id: 6,
      code: 'COMBO40',
      title: 'Combo Pack',
      description: '40% off on combo meals',
      discountType: 'percentage',
      discountValue: 40,
      minOrderValue: 599,
      maxDiscount: 200,
      category: 'combos',
      isActive: true,
      icon: '🎯',
      image: '💫',
      badge: 'BEST VALUE',
      color: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      urgency: '🚀 Flash Sale'
    }
  ]);

  const [claimedOffers, setClaimedOffers] = useState([]);

  const claimOffer = (offerCode) => {
    const offer = availableOffers.find(o => o.code === offerCode);
    if (offer && !claimedOffers.includes(offerCode)) {
      setClaimedOffers(prev => [...prev, offerCode]);
      return offer;
    }
    return null;
  };

  const getClaimedOffers = () => {
    return availableOffers.filter(offer => claimedOffers.includes(offer.code));
  };

  const getOffersByCategory = (category) => {
    if (category === 'all') return availableOffers;
    return availableOffers.filter(offer => 
      offer.category === category || offer.category === 'all'
    );
  };

  const getActiveOffers = () => {
    return availableOffers.filter(offer => offer.isActive);
  };

  const value = {
    availableOffers,
    claimedOffers,
    claimOffer,
    getClaimedOffers,
    getOffersByCategory,
    getActiveOffers
  };

  return (
    <OffersContext.Provider value={value}>
      {children}
    </OffersContext.Provider>
  );
};