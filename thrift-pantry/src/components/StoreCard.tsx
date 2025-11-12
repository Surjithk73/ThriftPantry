import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Star, Package } from 'lucide-react';
import Card from './Card';
import { Store } from '../types';
import { formatDistance } from '../utils/formatters';

interface StoreCardProps {
  store: Store;
}

const StoreCard: React.FC<StoreCardProps> = ({ store }) => {
  const navigate = useNavigate();

  return (
    <Card
      variant="elevated"
      padding="none"
      hoverable
      onClick={() => navigate(`/store/${store.id}`)}
      className="overflow-hidden"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={store.image}
          alt={store.name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
        {store.cuisine && (
          <span className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full text-xs font-medium text-gray-700 shadow-md">
            {store.cuisine}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-1">{store.name}</h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{store.description}</p>

        {/* Info Row */}
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-4">
            {store.rating && (
              <div className="flex items-center text-yellow-500">
                <Star className="h-4 w-4 fill-current mr-1" />
                <span className="text-gray-700 font-medium">{store.rating}</span>
              </div>
            )}
            {store.distance !== undefined && (
              <div className="flex items-center text-gray-500">
                <MapPin className="h-4 w-4 mr-1" />
                <span>{formatDistance(store.distance)}</span>
              </div>
            )}
          </div>
          {store.activeBags > 0 && (
            <div className="flex items-center text-primary-600 font-medium">
              <Package className="h-4 w-4 mr-1" />
              <span>{store.activeBags} bags</span>
            </div>
          )}
        </div>

        {/* Address */}
        <div className="mt-3 pt-3 border-t border-gray-100">
          <p className="text-xs text-gray-500 flex items-start">
            <MapPin className="h-3 w-3 mr-1 mt-0.5 flex-shrink-0" />
            {store.address}
          </p>
        </div>
      </div>
    </Card>
  );
};

export default StoreCard;

