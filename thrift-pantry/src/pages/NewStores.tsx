import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Store as StoreIcon, MapPin, Star, Package, ChevronRight } from 'lucide-react';
import Card from '../components/Card';
import Loading from '../components/Loading';
import { getAllRestaurants, getItemsByRestaurant } from '../services/firestore';

interface Restaurant {
  id: string;
  name: string;
  description: string;
  address: string;
  image: string;
  cuisine: string[];
  rating: number;
  totalReviews: number;
  isActive: boolean;
}

const NewStores: React.FC = () => {
  const navigate = useNavigate();
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [restaurantItems, setRestaurantItems] = useState<{ [key: string]: number }>({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadRestaurants = async () => {
      setIsLoading(true);
      try {
        const data = await getAllRestaurants();
        setRestaurants(data as Restaurant[]);

        // Load item counts for each restaurant
        const itemCounts: { [key: string]: number } = {};
        for (const restaurant of data) {
          const items = await getItemsByRestaurant(restaurant.id);
          itemCounts[restaurant.id] = items.length;
        }
        setRestaurantItems(itemCounts);
      } catch (error) {
        console.error('Error loading restaurants:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadRestaurants();
  }, []);

  if (isLoading) {
    return <Loading fullScreen text="Loading restaurants..." />;
  }

  if (restaurants.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <Card variant="elevated" padding="lg" className="max-w-md w-full text-center">
          <StoreIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">No Restaurants Yet</h2>
          <p className="text-gray-600">
            Check back soon! Restaurants will appear here once they join our platform.
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container-custom">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">All Restaurants</h1>
          <p className="text-lg text-gray-600">
            Discover local restaurants offering surplus food at great prices
          </p>
        </div>

        {/* Restaurant Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {restaurants.map((restaurant) => (
            <Card
              key={restaurant.id}
              variant="elevated"
              padding="none"
              className="overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
              onClick={() => navigate(`/store/${restaurant.id}`)}
            >
              {/* Restaurant Image */}
              <div className="relative h-48 bg-gray-200">
                <img
                  src={restaurant.image}
                  alt={restaurant.name}
                  className="w-full h-full object-cover"
                />
                {restaurantItems[restaurant.id] > 0 && (
                  <div className="absolute top-4 right-4 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {restaurantItems[restaurant.id]} items available
                  </div>
                )}
              </div>

              {/* Restaurant Info */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-xl font-bold text-gray-900">{restaurant.name}</h3>
                  <div className="flex items-center gap-1 text-sm">
                    <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                    <span className="font-semibold">{restaurant.rating}</span>
                    <span className="text-gray-500">({restaurant.totalReviews})</span>
                  </div>
                </div>

                {restaurant.description && (
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {restaurant.description}
                  </p>
                )}

                <div className="flex items-center text-sm text-gray-500 mb-3">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span className="line-clamp-1">{restaurant.address}</span>
                </div>

                {restaurant.cuisine && restaurant.cuisine.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {restaurant.cuisine.slice(0, 3).map((cuisine, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-primary-50 text-primary-700 text-xs font-medium rounded-full"
                      >
                        {cuisine}
                      </span>
                    ))}
                  </div>
                )}

                <button
                  className="w-full flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white py-2 px-4 rounded-lg transition-colors font-medium"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/store/${restaurant.id}`);
                  }}
                >
                  <Package className="h-4 w-4" />
                  View Menu
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NewStores;

