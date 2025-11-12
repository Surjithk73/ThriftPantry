import React, { useState, useEffect } from 'react';
import { Store as StoreIcon, Search } from 'lucide-react';
import Card from '../components/Card';
import RestaurantCard from '../components/RestaurantCard';
import Loading from '../components/Loading';
import { getUniqueBrands, getBranchesByBrandName, getItemsByRestaurant } from '../services/firestore';

interface Restaurant {
  id: string;
  name: string;
  brandName?: string;
  branchName?: string;
  branchCount?: number;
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

const Stores: React.FC = () => {
  const [brands, setBrands] = useState<Restaurant[]>([]);
  const [brandItems, setBrandItems] = useState<{ [key: string]: number }>({});
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState<string>('');

  useEffect(() => {
    const loadBrands = async () => {
      setIsLoading(true);
      try {
        // Load unique brands first and show them immediately
        const uniqueBrands = await getUniqueBrands();
        setBrands(uniqueBrands as Restaurant[]);
        setIsLoading(false); // Stop loading spinner to show brands
        
        // Load item counts in background (non-blocking)
        const itemCounts: { [key: string]: number } = {};
        
        // Use Promise.all to fetch all branch data in parallel
        await Promise.all(
          uniqueBrands.map(async (brand) => {
            try {
              const brandName = brand.brandName || brand.name;
              const branches = await getBranchesByBrandName(brandName);
              
              // Fetch items for all branches in parallel
              const itemPromises = branches.map(branch => getItemsByRestaurant(branch.id));
              const itemsArrays = await Promise.all(itemPromises);
              
              // Sum up all items
              const totalItems = itemsArrays.reduce((sum, items) => sum + items.length, 0);
              itemCounts[brand.id] = totalItems;
            } catch (error) {
              console.error(`Error loading items for brand ${brand.name}:`, error);
              itemCounts[brand.id] = 0; // Default to 0 on error
            }
          })
        );
        
        setBrandItems(itemCounts);
      } catch (error) {
        console.error('Error loading brands:', error);
        setIsLoading(false);
      }
    };

    loadBrands();
  }, []);

  // Filter brands based on search and cuisine
  const filteredBrands = brands.filter(brand => {
    const brandName = brand.brandName || brand.name;
    const matchesSearch = brandName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         brand.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCuisine = !selectedCuisine || brand.cuisine.includes(selectedCuisine);
    return matchesSearch && matchesCuisine;
  });

  // Get unique cuisines for filter
  const allCuisines = Array.from(new Set(brands.flatMap(r => r.cuisine)));

  if (isLoading && brands.length === 0) {
    return <Loading fullScreen text="Loading restaurants..." />;
  }

  if (!isLoading && brands.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <Card variant="elevated" padding="lg" className="max-w-md w-full text-center">
          <StoreIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">No Brands Yet</h2>
          <p className="text-gray-600">
            Check back soon! Brands will appear here once they join our platform.
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container-custom">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent mb-3">
            Discover Amazing Brands
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Save food, save money - explore top restaurants offering surplus meals at incredible prices
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search restaurants by name or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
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
          <p className="text-gray-700 text-lg">
            Showing <span className="font-bold text-primary-600">{filteredBrands.length}</span> brand{filteredBrands.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Brand Grid - 3 columns */}
        {filteredBrands.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBrands.map((brand) => (
              <RestaurantCard
                key={brand.id}
                restaurant={{
                  ...brand,
                  name: brand.brandName || brand.name,
                  itemCount: brandItems[brand.id] || 0,
                  branchCount: brand.branchCount
                }}
              />
            ))}
          </div>
        ) : (
          <Card variant="elevated" padding="lg" className="text-center">
            <StoreIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">No Brands Found</h3>
            <p className="text-gray-600">
              Try adjusting your search or filters
            </p>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Stores;
