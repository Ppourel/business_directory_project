import React from 'react';

const InteractiveMap = ({ address }) => {
  return (
    <div className="interactive-map">
      {/* This is a placeholder. In a real app, integrate with a maps API like Google Maps or Mapbox */}
      <p>Map for: {address}</p>
      <div className="map-placeholder">
        Interactive Map will be displayed here.
      </div>
    </div>
  );
};

export default InteractiveMap;
