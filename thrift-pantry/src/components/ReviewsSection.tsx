import React, { useState } from 'react';
import { Star, ThumbsUp, User } from 'lucide-react';
import Card from './Card';
import Button from './Button';
import { formatRelativeTime } from '../utils/formatters';

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  storeId: string;
  bagId?: string;
  rating: number;
  comment: string;
  date: string;
  helpful: number;
}

interface ReviewsSectionProps {
  reviews: Review[];
  averageRating?: number;
  totalReviews?: number;
}

const ReviewsSection: React.FC<ReviewsSectionProps> = ({ reviews, averageRating, totalReviews }) => {
  const [helpfulReviews, setHelpfulReviews] = useState<Set<string>>(new Set());

  const handleHelpful = (reviewId: string) => {
    setHelpfulReviews((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(reviewId)) {
        newSet.delete(reviewId);
      } else {
        newSet.add(reviewId);
      }
      return newSet;
    });
  };

  const renderStars = (rating: number, size: 'sm' | 'md' | 'lg' = 'md') => {
    const sizeClasses = {
      sm: 'h-3 w-3',
      md: 'h-4 w-4',
      lg: 'h-5 w-5',
    };

    return (
      <div className="flex items-center space-x-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${sizeClasses[size]} ${
              star <= rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  const ratingDistribution = [5, 4, 3, 2, 1].map((rating) => {
    const count = reviews.filter((r) => Math.round(r.rating) === rating).length;
    const percentage = totalReviews ? (count / totalReviews) * 100 : 0;
    return { rating, count, percentage };
  });

  return (
    <div className="space-y-6">
      {/* Rating Summary */}
      <Card variant="outlined" padding="lg">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Average Rating */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start space-x-4">
              <div>
                <div className="text-5xl font-bold text-gray-900">
                  {averageRating?.toFixed(1) || '0.0'}
                </div>
                <div className="mt-2">{renderStars(averageRating || 0, 'lg')}</div>
                <p className="text-sm text-gray-600 mt-2">
                  Based on {totalReviews || reviews.length} reviews
                </p>
              </div>
            </div>
          </div>

          {/* Rating Distribution */}
          <div className="space-y-2">
            {ratingDistribution.map((item) => (
              <div key={item.rating} className="flex items-center space-x-3">
                <span className="text-sm font-medium text-gray-700 w-8">{item.rating} ★</span>
                <div className="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-yellow-400 h-full transition-all duration-300"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
                <span className="text-sm text-gray-600 w-12 text-right">{item.count}</span>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Reviews List */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-gray-900">Customer Reviews</h3>
        {reviews.length > 0 ? (
          reviews.map((review) => (
            <Card key={review.id} variant="elevated" padding="lg">
              <div className="flex items-start space-x-4">
                {/* User Avatar */}
                <div className="flex-shrink-0">
                  {review.userAvatar ? (
                    <img
                      src={review.userAvatar}
                      alt={review.userName}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                      <User className="h-6 w-6 text-gray-500" />
                    </div>
                  )}
                </div>

                {/* Review Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h4 className="text-base font-semibold text-gray-900">{review.userName}</h4>
                      <div className="flex items-center space-x-2 mt-1">
                        {renderStars(review.rating)}
                        <span className="text-sm text-gray-500">
                          {formatRelativeTime(review.date)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-700 mt-2">{review.comment}</p>

                  {/* Helpful Button */}
                  <div className="mt-4 flex items-center space-x-4">
                    <button
                      onClick={() => handleHelpful(review.id)}
                      className={`flex items-center space-x-2 text-sm transition-colors ${
                        helpfulReviews.has(review.id)
                          ? 'text-primary-600'
                          : 'text-gray-600 hover:text-primary-600'
                      }`}
                    >
                      <ThumbsUp
                        className={`h-4 w-4 ${
                          helpfulReviews.has(review.id) ? 'fill-current' : ''
                        }`}
                      />
                      <span>
                        Helpful ({review.helpful + (helpfulReviews.has(review.id) ? 1 : 0)})
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          ))
        ) : (
          <Card variant="outlined" padding="lg">
            <div className="text-center py-8">
              <Star className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-600">No reviews yet. Be the first to review!</p>
            </div>
          </Card>
        )}
      </div>

      {/* Load More Button */}
      {reviews.length > 5 && (
        <div className="text-center">
          <Button variant="outline">Load More Reviews</Button>
        </div>
      )}
    </div>
  );
};

export default ReviewsSection;

