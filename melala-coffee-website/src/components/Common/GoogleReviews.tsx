'use client';

import { useState, useSyncExternalStore } from 'react';

const emptySubscribe = () => () => {};

// Mock reviews data
const reviews = [
  {
    id: 1,
    author: "Samuel T.",
    rating: 5,
    text: "The best traditional coffee ceremony in Addis! The Jebena coffee is incredibly authentic and the atmosphere feels just like home.",
    date: "2 weeks ago",
    profilePic: "S",
  },
  {
    id: 2,
    author: "Hana B.",
    rating: 5,
    text: "Beautiful place with amazing staff. Their Macchiato is perfect and the traditional snacks (especially the Kolo) are always fresh.",
    date: "1 month ago",
    profilePic: "H",
  },
  {
    id: 3,
    author: "Dawit M.",
    rating: 5,
    text: "A hidden gem in Wesen area. The interior design beautifully blends modern comfort with Ethiopian culture. Highly recommended!",
    date: "2 months ago",
    profilePic: "D",
  },
];

export default function GoogleReviews() {
  const [activeReview, setActiveReview] = useState(0);
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  const nextReview = () => {
    setActiveReview((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const prevReview = () => {
    setActiveReview((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  if (!mounted) return null;

  return (
    <section className="py-16 bg-background-alt" aria-labelledby="reviews-heading">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 id="reviews-heading" className="text-3xl font-bold mb-4">
            What Our Community Says
          </h2>
          <div className="flex items-center justify-center space-x-2">
            <span className="text-2xl" aria-label="5 stars">⭐⭐⭐⭐⭐</span>
            <span className="font-semibold text-lg">5.0</span>
            <span className="text-gray-600">(42 Reviews on Google)</span>
          </div>
        </div>

        <div className="max-w-3xl mx-auto relative">
          <div className="bg-white rounded-xl shadow-md p-8 md:p-12 text-center">
            {/* Review Content */}
            <div className="mb-6">
              <div className="w-16 h-16 bg-accent-gold text-primary-brown text-2xl font-bold rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                {reviews[activeReview].profilePic}
              </div>
              <div className="flex justify-center mb-4">
                {[...Array(reviews[activeReview].rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xl" aria-hidden="true">★</span>
                ))}
              </div>
              <p className="text-lg md:text-xl italic text-gray-700 mb-6">
                &quot;{reviews[activeReview].text}&quot;
              </p>
              <div>
                <h3 className="font-bold text-lg text-primary-brown">{reviews[activeReview].author}</h3>
                <p className="text-sm text-gray-500">{reviews[activeReview].date}</p>
              </div>
            </div>
            
            {/* Navigation Controls */}
            <div className="flex justify-between absolute top-1/2 -translate-y-1/2 left-0 right-0 px-2 md:-px-4">
              <button
                onClick={prevReview}
                className="w-10 h-10 bg-white shadow-md rounded-full flex items-center justify-center text-primary-brown hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-accent-gold transform -translate-x-1/2 md:-translate-x-full transition-transform"
                aria-label="Previous review"
              >
                <span aria-hidden="true">&larr;</span>
              </button>
              <button
                onClick={nextReview}
                className="w-10 h-10 bg-white shadow-md rounded-full flex items-center justify-center text-primary-brown hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-accent-gold transform translate-x-1/2 md:translate-x-full transition-transform"
                aria-label="Next review"
              >
                <span aria-hidden="true">&rarr;</span>
              </button>
            </div>
          </div>
          
          {/* Indicators */}
          <div className="flex justify-center space-x-2 mt-6">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveReview(index)}
                className={`w-3 h-3 rounded-full focus:outline-none focus:ring-2 focus:ring-accent-gold ${
                  activeReview === index ? 'bg-primary-brown' : 'bg-gray-300'
                }`}
                aria-label={`Go to review ${index + 1}`}
                aria-current={activeReview === index ? 'true' : 'false'}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
