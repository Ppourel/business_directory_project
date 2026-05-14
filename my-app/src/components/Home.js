import React, { useState } from "react";
import "./Home.css";

const businesses = [
  {
    id: 1,
    name: "Green Café",
    description: "A cozy café with organic coffees and healthy treats.",
    address: "123 Main Street",
    rating: 4.5,
    image: "/cafe.jpg",
  },
  {
    id: 2,
    name: "Tech Hub",
    description: "Innovative electronics store and repair shop.",
    address: "456 Tech Avenue",
    rating: 4.0,
    image: "/tech hub.jpg",
  },
  {
    id: 3,
    name: "Blooming Flowers",
    description: "A fresh flower boutique with custom arrangements.",
    address: "789 Garden Lane",
    rating: 4.8,
    image: "/flowers.jpg",
  },
  {
    id: 4,
    name: "Fitness Pro Gym",
    description: "Your destination for health and fitness training.",
    address: "101 Muscle Street",
    rating: 4.6,
    image: "/gym.jpg",
  },
  {
    id: 5,
    name: "Urban Bites",
    description: "Trendy restaurant serving delicious gourmet dishes.",
    address: "222 Food Street",
    rating: 4.7,
    image: "/restraunt.jpg",
  },
  {
    id: 6,
    name: "Book Haven",
    description: "A paradise for book lovers with a vast collection.",
    address: "78 Library Lane",
    rating: 4.9,
    image: "/books.jpg",
  },
  {
    id: 7,
    name: "Style Studio",
    description: "Fashion boutique with trendy apparel and accessories.",
    address: "15 Fashion Avenue",
    rating: 4.3,
    image: "/fashion.jpg",
  },
  {
    id: 8,
    name: "Digital Den",
    description: "One-stop shop for digital gadgets and accessories.",
    address: "900 Tech Park",
    rating: 4.5,
    image: "/access.jpg",
  },
];

const BusinessDirectory = () => {
  const [selectedBusiness, setSelectedBusiness] = useState(null);

  return (
    <div className="business-directory">
      <h2>Business Directory</h2>
      <p>Find local businesses here!</p>

      <div className="business-grid">
        {businesses.map((business) => (
          <div key={business.id} className="business-card">
            <img src={business.image} alt={business.name} className="business-image" />
            <div className="business-info">
              <h3>{business.name}</h3>
              <p>{business.description}</p>
              <p className="address">📍 {business.address}</p>
              <p className="rating">⭐ {business.rating}</p>
              <button
                className="details-button"
                onClick={() => setSelectedBusiness(business)}
              >
                View Details
              </button>
              <button
                className="locate-button"
                onClick={() => {
                  const destination = encodeURIComponent(business.address);
                  const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${destination}`;
                  window.open(mapsUrl, "_blank");
                }}
              >
                Locate
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedBusiness && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedBusiness(null)}
        >
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedBusiness.image}
              alt={selectedBusiness.name}
              style={{ width: "100%", borderRadius: "8px" }}
            />
            <h2>{selectedBusiness.name}</h2>
            <p>
              <strong>Description:</strong> {selectedBusiness.description}
            </p>
            <p>
              <strong>Address:</strong> {selectedBusiness.address}
            </p>
            <p>
              <strong>Rating:</strong> ⭐ {selectedBusiness.rating}
            </p>
            <button onClick={() => setSelectedBusiness(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BusinessDirectory;
