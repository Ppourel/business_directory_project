import React from 'react';

const BusinessProfile = ({ business }) => {
  return (
    <div className="business-profile">
      <h2>{business.name}</h2>
      <p>{business.description}</p>
      <p><strong>Location:</strong> {business.address}</p>
      <p><strong>Rating:</strong> {business.rating} ★</p>
      {/* Additional details like hours, website, etc. can be added here */}
    </div>
  );
};

export default BusinessProfile;
