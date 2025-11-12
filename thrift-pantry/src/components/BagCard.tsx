import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Package, MapPin, Heart } from 'lucide-react';
import Card from './Card';
import Button from './Button';
import { Bag } from '../types';
import { formatCurrency, formatTime } from '../utils/formatters';
import { useFavorites } from '../contexts/FavoritesContext';

interface BagCardProps {
  bag: Bag;
}

const BagCard: React.FC<BagCardProps> = ({ bag }) => {
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(bag.id);
  const discountPercentage = Math.round(((bag.originalPrice - bag.price) / bag.originalPrice) * 100);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(bag.id);
  };

  return (
    <Card 
      variant="elevated" 
      padding="none" 
      hoverable 
      className="overflow-hidden hover-lift group cursor-pointer transform transition-all duration-300"
      onClick={() => navigate(`/bag/${bag.id}`)}
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={bag.image}
          alt={bag.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Discount Badge */}
        <div className="absolute top-3 left-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white px-3 py-1.5 rounded-full text-sm font-bold shadow-lg backdrop-blur-sm">
          <span className="flex items-center gap-1">
            <span className="text-xs">💰</span>
            {discountPercentage}% OFF
          </span>
        </div>
        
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
        
        {/* Low Stock Badge */}
        {bag.availableQuantity <= 3 && (
          <div className="absolute bottom-3 right-3 bg-gradient-to-r from-red-500 to-red-600 text-white px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg animate-pulse">
            <span className="flex items-center gap-1">
              <span>🔥</span>
              Only {bag.availableQuantity} left!
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Store Name */}
        <p className="text-xs text-gray-500 mb-1 flex items-center">
          <MapPin className="h-3 w-3 mr-1" />
          {bag.storeName}
        </p>

        {/* Title */}
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{bag.title}</h3>

        {/* Description */}
        <p className="text-sm text-gray-600 mb-2 line-clamp-2">{bag.description}</p>

        {/* Dietary Tags */}
        {bag.dietaryTags && bag.dietaryTags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-2">
            {bag.dietaryTags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-xs bg-gradient-to-r from-green-50 to-emerald-50 text-green-700 font-medium px-2.5 py-1 rounded-full border border-green-200/50"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Allergen Warning */}
        {bag.allergens && bag.allergens.length > 0 && (
          <p className="text-xs text-orange-600 mb-2">
            ⚠️ {bag.allergens.slice(0, 2).join(', ')}
          </p>
        )}

        {/* Pickup Time */}
        <div className="flex items-center text-sm text-gray-500 mb-4">
          <Clock className="h-4 w-4 mr-2" />
          <span>
            Pickup: {formatTime(bag.pickupTimeStart)} - {formatTime(bag.pickupTimeEnd)}
          </span>
        </div>

        {/* Price and Button */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div>
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl font-extrabold bg-gradient-to-r from-primary-600 to-primary-500 bg-clip-text text-transparent">
                {formatCurrency(bag.price)}
              </span>
              <span className="text-sm text-gray-400 line-through font-medium">
                {formatCurrency(bag.originalPrice)}
              </span>
            </div>
            <div className="flex items-center text-xs text-gray-500 mt-1.5 font-medium">
              <Package className="h-3.5 w-3.5 mr-1.5 text-primary-500" />
              <span>{bag.availableQuantity} available</span>
            </div>
          </div>
          <Button
            variant="primary"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/bag/${bag.id}`);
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

export default BagCard;

