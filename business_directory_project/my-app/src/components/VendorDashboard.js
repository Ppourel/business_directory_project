import React, { useState } from 'react';
import axios from 'axios';
import './VendorDashboard.css';

const VendorDashboard = () => {
  const [storeData, setStoreData] = useState({
    description: '',
    location: ''
  });
  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    setStoreData({ ...storeData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('description', storeData.description);
    formData.append('location', storeData.location);
    formData.append('image', image);

    try {
      const res = await axios.post('http://localhost:5000/api/vendor/store', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      alert('Store info uploaded successfully');
    } catch (err) {
      alert(err.response?.data?.msg || 'Failed to upload store info');
    }
  };

  return (
    <div className="vendor-dashboard">
      <form className="vendor-form" onSubmit={handleSubmit}>
        <h2>Upload Store Info</h2>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          required
        />
        <textarea
          name="description"
          placeholder="Store description"
          value={storeData.description}
          onChange={handleChange}
          required
        />
        <input
          name="location"
          placeholder="Store location"
          value={storeData.location}
          onChange={handleChange}
          required
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default VendorDashboard;
