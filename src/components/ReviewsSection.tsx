import React from 'react';
import { Star } from 'lucide-react';
import { reviews } from '../data/products';

export const ReviewsSection: React.FC = () => {
  const featuredReviews = reviews.slice(0, 3);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what fashion enthusiasts are saying about Revitakor.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {featuredReviews.map((review) => (
            <div key={review.id} className="bg-slate-50 rounded-lg p-6 hover:shadow-md transition-shadow duration-300">
              {/* Stars */}
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={i < review.rating 
                      ? 'text-amber-400 fill-current' 
                      : 'text-gray-300'
                    }
                  />
                ))}
              </div>

              {/* Review Title */}
              <h3 className="font-semibold text-slate-800 mb-2">
                "{review.title}"
              </h3>

              {/* Review Content */}
              <p className="text-slate-600 mb-4 leading-relaxed">
                {review.comment}
              </p>

              {/* Customer Info */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-slate-800">
                    {review.customerName}
                  </p>
                  <p className="text-xs text-slate-500">
                    {new Date(review.date).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </p>
                </div>
                {review.verified && (
                  <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                    ✓ Verified
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Overall Rating */}
        <div className="mt-12 text-center bg-slate-800 text-white rounded-lg p-8">
          <div className="flex items-center justify-center mb-4">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={24}
                className="text-amber-400 fill-current mx-1"
              />
            ))}
          </div>
          <h3 className="text-2xl font-bold mb-2">4.8 out of 5</h3>
          <p className="text-slate-300">Based on 1,247+ verified reviews</p>
        </div>
      </div>
    </section>
  );
};