import React, { useState, useEffect } from 'react';
import { Store as StoreIcon } from 'lucide-react';
import Card from '../components/Card';
import RestaurantCard from '../components/RestaurantCard';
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
  location?: { lat: number; lng: number };
  phone?: string;
  email?: string;
  isActive: boolean;
}

const NewStores: React.FC = () => {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [restaurantItems, setRestaurantItems] = useState<{ [key: string]: number }>({});
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState<string>('');

  useEffect(() => {
    const loadRestaurants = async () => {
      setIsLoading(true);
      try {
        // Load all restaurants
        const allRestaurants = await getAllRestaurants();
        setRestaurants(allRestaurants as Restaurant[]);
        
        // Load item counts for each restaurant
        const itemCounts: { [key: string]: number } = {};
        for (const restaurant of allRestaurants) {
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

  // Filter restaurants based on search and cuisine
  const filteredRestaurants = restaurants.filter(restaurant => {
    const matchesSearch = restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         restaurant.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCuisine = !selectedCuisine || restaurant.cuisine.includes(selectedCuisine);
    return matchesSearch && matchesCuisine;
  });

  // Get unique cuisines for filter
  const allCuisines = Array.from(new Set(restaurants.flatMap(r => r.cuisine)));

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

        {/* Search and Filter */}
        <div className="mb-8 flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search restaurants by name or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
          <div className="w-full md:w-64">
            <select
              value={selectedCuisine}
              onChange={(e) => setSelectedCuisine(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white"
            >
              <option value="">All Cuisines</option>
              {allCuisines.map((cuisine) => (
                <option key={cuisine} value={cuisine}>{cuisine}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing <span className="font-bold text-gray-900">{filteredRestaurants.length}</span> restaurant{filteredRestaurants.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Restaurant Grid */}
        {filteredRestaurants.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredRestaurants.map((restaurant) => (
              <RestaurantCard
                key={restaurant.id}
                restaurant={{
                  ...restaurant,
                  itemCount: restaurantItems[restaurant.id] || 0
                }}
              />
            ))}
          </div>
        ) : (
          <Card variant="elevated" padding="lg" className="text-center">
            <StoreIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">No Restaurants Found</h3>
            <p className="text-gray-600">
              Try adjusting your search or filters
            </p>
          </Card>
        )}
      </div>
    </div>
  );
};

export default NewStores;

