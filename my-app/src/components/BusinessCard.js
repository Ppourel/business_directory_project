import React from 'react';

const BusinessCard = ({ business }) => {
  return (
    <div className="business-card">
      <h3>{business.name}</h3>
      <p>{business.description}</p>
      <p><strong>Address:</strong> {business.address}</p>
      <p><strong>Rating:</strong> {business.rating} ★</p>
    </div>
  );
};

export default BusinessCard;
