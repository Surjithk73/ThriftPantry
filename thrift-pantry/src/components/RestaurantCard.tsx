import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Star, Package, Heart } from 'lucide-react';
import Card from './Card';
import Button from './Button';
import { useFavorites } from '../contexts/FavoritesContext';

interface RestaurantCardProps {
  restaurant: {
    id: string;
    name: string;
    description?: string;
    address: string;
    image: string;
    logo?: string;
    cuisine: string[];
    rating?: number;
    totalReviews?: number;
    itemCount?: number;
    branchCount?: number;
  };
}

const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant }) => {
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(restaurant.id);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(restaurant.id);
  };

  // Calculate a mock discount for visual appeal (can be removed or made dynamic)
  const mockDiscount = restaurant.itemCount && restaurant.itemCount > 10 ? 30 : 25;

  return (
    <Card 
      variant="elevated" 
      padding="none" 
      hoverable 
      className="overflow-hidden hover-lift group cursor-pointer transform transition-all duration-300"
      onClick={() => navigate(`/store/${restaurant.id}`)}
    >
      {/* Brand Logo Section */}
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-100">
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <img
            src={restaurant.logo || restaurant.image}
            alt={restaurant.name}
            className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-110 drop-shadow-lg"
          />
        </div>
        {/* Subtle Pattern Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.05),rgba(255,255,255,0))]" />
        {/* Gradient Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary-600/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Discount Badge */}
        {restaurant.itemCount && restaurant.itemCount > 0 && (
          <div className="absolute top-3 left-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white px-3 py-1.5 rounded-full text-sm font-bold shadow-lg backdrop-blur-sm">
            <span className="flex items-center gap-1">
              <span className="text-xs">💰</span>
              {mockDiscount}% OFF
            </span>
          </div>
        )}
        
        {/* Favorite Button */}
        <button
          onClick={handleFavoriteClick}
          className={`absolute top-3 right-3 p-2.5 rounded-full transition-all transform hover:scale-110 ${
            favorite 
              ? 'bg-gradient-to-br from-red-500 to-red-600 text-white shadow-lg shadow-red-500/30' 
              : 'bg-white/95 backdrop-blur-sm text-gray-700 hover:bg-red-50 shadow-md'
          }`}
        >
          <Heart className={`h-5 w-5 ${favorite ? 'fill-current' : ''}`} />
        </button>
        
        {/* Item Count Badge */}
        {restaurant.itemCount && restaurant.itemCount > 0 && (
          <div className="absolute bottom-3 right-3 bg-gradient-to-r from-green-500 to-green-600 text-white px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg">
            <span className="flex items-center gap-1">
              <Package className="h-3 w-3" />
              {restaurant.itemCount} {restaurant.itemCount === 1 ? 'item' : 'items'}
            </span>
          </div>
        )}
        
        {/* Branch Count Badge */}
        {restaurant.branchCount && restaurant.branchCount > 1 && (
          <div className="absolute bottom-3 left-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg">
            <span className="flex items-center gap-1">
              📍 {restaurant.branchCount} {restaurant.branchCount === 1 ? 'branch' : 'branches'}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Restaurant Name */}
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{restaurant.name}</h3>

        {/* Location */}
        <p className="text-xs text-gray-500 mb-2 flex items-center line-clamp-1">
          <MapPin className="h-3 w-3 mr-1 flex-shrink-0" />
          {restaurant.address}
        </p>

        {/* Description */}
        {restaurant.description && (
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">{restaurant.description}</p>
        )}

        {/* Cuisine Tags */}
        {restaurant.cuisine && restaurant.cuisine.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {restaurant.cuisine.slice(0, 3).map((cuisine, index) => (
              <span
                key={index}
                className="text-xs bg-gradient-to-r from-slate-50 to-slate-100 text-slate-700 font-medium px-2.5 py-1 rounded-full border border-slate-200/50"
              >
                {cuisine}
              </span>
            ))}
            {restaurant.cuisine.length > 3 && (
              <span className="text-xs bg-slate-100 text-slate-600 font-medium px-2.5 py-1 rounded-full">
                +{restaurant.cuisine.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Rating and Button */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div>
            {restaurant.rating && (
              <div className="flex items-center space-x-1">
                <Star className="h-4 w-4 text-yellow-400 fill-current" />
                <span className="text-sm font-bold text-gray-900">{restaurant.rating.toFixed(1)}</span>
                {restaurant.totalReviews && (
                  <span className="text-xs text-gray-500">({restaurant.totalReviews})</span>
                )}
              </div>
            )}
            {!restaurant.rating && (
              <span className="text-xs text-gray-400">No reviews yet</span>
            )}
          </div>
          <Button
            variant="primary"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/store/${restaurant.id}`);
            }}
            className="shadow-md hover:shadow-lg transform hover:scale-105 transition-all"
          >
            <span className="font-semibold">View Details</span>
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default RestaurantCard;
