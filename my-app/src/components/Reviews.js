import React from 'react';

const Reviews = ({ businessId }) => {
  // Sample reviews; in a real app, you might fetch these from an API
  const sampleReviews = [
    {
      id: 1,
      author: 'Jane Doe',
      content: 'Great service and friendly staff!',
      rating: 5,
    },
    {
      id: 2,
      author: 'John Smith',
      content: 'Cozy ambiance but a bit pricey.',
      rating: 4,
    },
  ];

  return (
    <div className="reviews">
      {sampleReviews.map(review => (
        <div key={review.id} className="review">
          <p><strong>{review.author}</strong> - {review.rating} ★</p>
          <p>{review.content}</p>
        </div>
      ))}
    </div>
  );
};

export default Reviews;
