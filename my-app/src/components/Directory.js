import React, { useState, useEffect } from "react";
import "./Directory.css";

const businesses = [
  {
    id: 1,
    name: "Royal Bakery",
    description: "Fresh breads, cakes, and pastries since 1998.",
    address: "12 Baker Street, Kolkata",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    name: "TechFix Hub",
    description: "Expert tech repairs and accessories.",
    address: "45 Tech Lane, Mumbai",
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    name: "Green Grocers",
    description: "Organic and fresh produce daily.",
    address: "78 Market Road, Kolkata",
    rating: 3.8,
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    name: "Elite Spa",
    description: "Relaxing treatments for body and mind.",
    address: "23 Wellness Blvd, Delhi",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5,
    name: "Sunshine Cafe",
    description: "Cozy place for coffee and snacks.",
    address: "101 Coffee Street, Mumbai",
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 6,
    name: "Fitness Pro",
    description: "State-of-the-art fitness center.",
    address: "56 Muscle Avenue, Delhi",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1554284126-4e76c19da235?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 7,
    name: "Book Haven",
    description: "Your destination for all genres of books.",
    address: "89 Library Lane, Kolkata",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 8,
    name: "Urban Clothing",
    description: "Trendy apparel for all ages.",
    address: "110 Fashion Street, Mumbai",
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1521335629791-ce4aec67dd47?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 9,
    name: "Pet Paradise",
    description: "Everything for your furry friends.",
    address: "33 Animal Road, Delhi",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 10,
    name: "Gadget Galaxy",
    description: "Latest gadgets and accessories.",
    address: "72 Tech Park, Mumbai",
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1510557880182-3c5a0c9ff4a7?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 11,
    name: "Sweet Tooth",
    description: "Delicious sweets and chocolates.",
    address: "95 Candy Lane, Kolkata",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1505253210343-2f48b270d6d9?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 12,
    name: "FreshMart",
    description: "Daily essentials and groceries.",
    address: "67 Market Street, Delhi",
    rating: 4.0,
    image: "https://images.unsplash.com/photo-1583337130417-dba1a2e32db1?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 13,
    name: "Cinema World",
    description: "Latest movies and popcorn!",
    address: "44 Movie Blvd, Mumbai",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1519974719765-e6559eac2575?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 14,
    name: "Healthy Life",
    description: "Medicines and health supplements.",
    address: "88 Pharmacy Road, Kolkata",
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1576765607921-318d5a69fa1a?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 15,
    name: "Techie Toys",
    description: "Cool gadgets and toys for tech lovers.",
    address: "19 Toy Street, Delhi",
    rating: 3.9,
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 16,
    name: "Style Studio",
    description: "Haircuts, styling, and beauty services.",
    address: "5 Fashion Ave, Mumbai",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 17,
    name: "Artisan Crafts",
    description: "Unique handmade products from local artists.",
    address: "17 Craft Street, Kolkata",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 18,
    name: "The Greenhouse",
    description: "Indoor and outdoor plants for your home.",
    address: "23 Garden Lane, Delhi",
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 19,
    name: "Speedy Repairs",
    description: "Fast and reliable repairs for electronics.",
    address: "98 Fixit Road, Mumbai",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 20,
    name: "Luxury Linens",
    description: "Elegant linens and home accessories.",
    address: "54 Home Street, Kolkata",
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?auto=format&fit=crop&w=800&q=80",
  },
];

const StoreDirectory = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [minRating, setMinRating] = useState(0);
  const [selectedBusiness, setSelectedBusiness] = useState(null);
  const [dynamicBusinesses, setDynamicBusinesses] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/businesses')
      .then(res => res.json())
      .then(data => setDynamicBusinesses(data))
      .catch(err => console.error("Failed to fetch businesses:", err));
  }, []);

  const sourceBusinesses = dynamicBusinesses.length > 0 ? dynamicBusinesses : businesses;

  const filteredBusinesses = sourceBusinesses.filter((b) => {
    const matchesSearch =
      b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRating = b.rating >= minRating;
    return matchesSearch && matchesRating;
  });

  return (
    <div className="business-directory">
      <h2>Business Directory</h2>
      <p>Find local businesses here!</p>

      <div className="filters">
        <input
          type="text"
          placeholder="Search by name, description, or address"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />

        <select
          value={minRating}
          onChange={(e) => setMinRating(Number(e.target.value))}
          className="rating-select"
        >
          <option value={0}>All Ratings</option>
          <option value={3}>3 Stars & Up</option>
          <option value={4}>4 Stars & Up</option>
          <option value={4.5}>4.5 Stars & Up</option>
        </select>
      </div>

      <div className="business-grid">
        {filteredBusinesses.length === 0 && (
          <p>No businesses match your criteria.</p>
        )}

        {filteredBusinesses.map((business) => (
          <div
            key={business.id}
            className="business-card"
            onClick={() => setSelectedBusiness(business)}
          >
            <img
              src={business.image}
              alt={business.name}
              className="business-image"
            />
            <div className="business-info">
              <h3>{business.name}</h3>
              <p>{business.description}</p>
              <p className="address">📍 {business.address}</p>
              <p className="rating">⭐ {business.rating}</p>
              <button
                className="details-button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedBusiness(business);
                }}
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

export default StoreDirectory;
