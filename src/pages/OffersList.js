import React from 'react';
import { useOffers } from './OffersContext';
import './Offers.css';

const OffersList = () => {
  const { availableOffers, claimOffer, claimedOffers } = useOffers();

  const handleClaimOffer = (offerCode) => {
    const claimed = claimOffer(offerCode);
    if (claimed) {
      alert(`Use this code: ${offerCode} to claim the offer`);
    } else {
      alert('Offer already claimed or not available!');
    }
  };

  return (
    <div className="offers-container">
      <h1 className="offers-title">Special Offers</h1>
      
      <div className="offers-grid">
        {availableOffers.map((offer) => (
          <div 
            key={offer.id} 
            className="offer-card"
            style={{ background: offer.color }}
          >
            <div className="offer-badge">{offer.badge}</div>
            <div className="offer-header">
              <span className="offer-icon">{offer.icon}</span>
              <span className="offer-urgency">{offer.urgency}</span>
            </div>
            
            <div className="offer-content">
              <h3 className="offer-title">{offer.title}</h3>
              <p className="offer-description">{offer.description}</p>
              
              <div className="offer-details">
                <span className="offer-code">Code: {offer.code}</span>
                <span className="offer-min-order">
                  🛒 Min. order: ₹{offer.minOrderValue}
                </span>
              </div>
            </div>
            <button
              className={`claim-button ${
                claimedOffers.includes(offer.code) ? 'claimed' : ''
              }`}
              onClick={() => handleClaimOffer(offer.code)}
              disabled={claimedOffers.includes(offer.code)}
            >
              {claimedOffers.includes(offer.code) ? 'CLAIMED' : 'CLAIM OFFER'}
            </button>

            <div className="offer-footer">
              <span className="security-badge">Secure •  All Cards Accepted</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OffersList;