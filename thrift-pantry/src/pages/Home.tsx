import React, { useState, useEffect } from 'react';
import { Search, MapPin, Filter, X, Leaf, DollarSign, Users, Star, Quote, ChevronDown, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Input from '../components/Input';
import Button from '../components/Button';
import Card from '../components/Card';
import BagCard from '../components/BagCard';
import MapView from '../components/MapView';
import Loading from '../components/Loading';
import HeroImageCarousel from '../components/HeroImageCarousel';
import { Store, Bag, SearchFilters } from '../types';
import { getAllActiveItems, getAllRestaurants } from '../services/firestore';
import { chennaiRestaurants } from '../utils/chennaiRestaurants';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [stores, setStores] = useState<Store[]>([]);
  const [bags, setBags] = useState<Bag[]>([]);
  const [showMap, setShowMap] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({
    query: '',
    cuisine: '',
    maxPrice: undefined,
    maxDistance: undefined,
  });

  useEffect(() => {
    // Load data from Firebase
    const loadData = async () => {
      setIsLoading(true);
      try {
        console.log('🔄 Loading Home page data...');
        
        // Load restaurants from Firebase
        console.log('📍 Loading restaurants...');
        const firebaseRestaurants = await getAllRestaurants();
        console.log(`✅ Loaded ${firebaseRestaurants.length} restaurants`);
        
        // Load items from Firebase (limit to 100 initially to prevent hanging)
        console.log('🍽️ Loading items...');
        const firebaseItems = await getAllActiveItems(100);
        console.log(`✅ Loaded ${firebaseItems.length} items`);
        
        // Map real Chennai restaurants to Store type for map display
        const chennaiStores: Store[] = chennaiRestaurants.map((restaurant, index) => ({
          id: `chennai-${index}`,
          name: restaurant.name,
          description: restaurant.description,
          address: restaurant.address,
          location: restaurant.location,
          image: restaurant.image,
          cuisine: Array.isArray(restaurant.cuisine) ? restaurant.cuisine[0] : restaurant.cuisine[0],
          rating: restaurant.rating,
          distance: 0.5,
          activeBags: 0
        }));
        
        // Process Firebase data
        let firebaseBags: Bag[] = [];
        let firebaseStores: Store[] = [];
        
        if (firebaseItems && firebaseItems.length > 0 && firebaseRestaurants && firebaseRestaurants.length > 0) {
          // Create a set of valid restaurant IDs
          const validRestaurantIds = new Set(firebaseRestaurants.map((r: any) => r.id));
          
          // Filter and map Firebase items to Bag type
          firebaseBags = firebaseItems
            .filter((item: any) => validRestaurantIds.has(item.restaurantId))
            .map((item: any) => ({
              id: item.id,
              storeId: item.restaurantId,
              storeName: item.restaurantName,
              title: item.title,
              description: item.description,
              contents: item.contents || [],
              price: item.price,
              originalPrice: item.originalPrice,
              availableQuantity: item.availableQuantity,
              pickupTimeStart: item.pickupTimeStart,
              pickupTimeEnd: item.pickupTimeEnd,
              image: item.image,
              createdAt: item.createdAt?.toDate ? item.createdAt.toDate().toISOString() : (item.createdAt || new Date().toISOString())
            }));
          
          // Map Firebase restaurants to Store type
          firebaseStores = firebaseRestaurants.map((restaurant: any) => ({
            id: restaurant.id,
            name: restaurant.name,
            description: restaurant.description || '',
            address: restaurant.address || '',
            location: restaurant.location || { lat: 13.0827, lng: 80.2707 },
            image: restaurant.image || 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80',
            cuisine: Array.isArray(restaurant.cuisine) ? restaurant.cuisine[0] : (restaurant.cuisine || 'Restaurant'),
            rating: restaurant.rating || 4.5,
            distance: 0.5,
            activeBags: firebaseBags.filter((bag: Bag) => bag.storeId === restaurant.id).length
          }));
        }
        
        // Merge Chennai restaurants with Firebase restaurants (remove duplicates by name)
        const allStores = [...firebaseStores, ...chennaiStores];
        const uniqueStores = allStores.filter((store, index, self) => 
          index === self.findIndex((s) => s.name.toLowerCase() === store.name.toLowerCase())
        );
        
        console.log('📍 Loading restaurants on map:');
        console.log(`  - Firebase restaurants: ${firebaseStores.length}`);
        console.log(`  - Chennai restaurants: ${chennaiStores.length}`);
        console.log(`  - Total unique stores: ${uniqueStores.length}`);
        
        // Set bags (only from Firebase) and stores (merged)
        setBags(firebaseBags);
        setStores(uniqueStores);
        
      } catch (error) {
        console.error('❌ Error loading Home page data:', error);
        console.error('Error details:', error instanceof Error ? error.message : error);
        // On error, still show Chennai restaurants on map
        const chennaiStores: Store[] = chennaiRestaurants.map((restaurant, index) => ({
          id: `chennai-${index}`,
          name: restaurant.name,
          description: restaurant.description,
          address: restaurant.address,
          location: restaurant.location,
          image: restaurant.image,
          cuisine: Array.isArray(restaurant.cuisine) ? restaurant.cuisine[0] : restaurant.cuisine[0],
          rating: restaurant.rating,
          distance: 0.5,
          activeBags: 0
        }));
        setStores(chennaiStores);
        setBags([]);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  // Real-time search effect - triggers as user types
  useEffect(() => {
    const performSearch = async () => {
      const query = (filters.query || '').toLowerCase().trim();
      
      try {
        // Get fresh data from Firebase
        const firebaseRestaurants = await getAllRestaurants();
        const firebaseItems = await getAllActiveItems();
        
        // Filter Chennai restaurants based on search
        const filteredChennaiRestaurants = chennaiRestaurants.filter((restaurant) => {
          const matchesQuery = !query || 
            restaurant.name.toLowerCase().includes(query) ||
            restaurant.description.toLowerCase().includes(query) ||
            restaurant.cuisine.join(' ').toLowerCase().includes(query) ||
            restaurant.address.toLowerCase().includes(query);
          
          const matchesCuisine = !filters.cuisine || 
            restaurant.cuisine.some((c: string) => c.toLowerCase() === filters.cuisine?.toLowerCase());

          return matchesQuery && matchesCuisine;
        });

        // Map filtered Chennai restaurants to Store type
        const chennaiStores: Store[] = filteredChennaiRestaurants.map((restaurant, index) => ({
          id: `chennai-${index}`,
          name: restaurant.name,
          description: restaurant.description,
          address: restaurant.address,
          location: restaurant.location,
          image: restaurant.image,
          cuisine: restaurant.cuisine[0],
          rating: restaurant.rating,
          distance: 0.5,
          activeBags: 0
        }));
        
        // Filter Firebase restaurants
        let firebaseStores: Store[] = [];
        let filteredBags: Bag[] = [];
        
        if (firebaseRestaurants && firebaseItems) {
          const validRestaurantIds = new Set(firebaseRestaurants.map((r: any) => r.id));
          
          const filteredFirebaseRestaurants = firebaseRestaurants.filter((restaurant: any) => {
            const matchesQuery = !query || 
              restaurant.name.toLowerCase().includes(query) ||
              restaurant.description?.toLowerCase().includes(query) ||
              (Array.isArray(restaurant.cuisine) ? restaurant.cuisine.join(' ').toLowerCase().includes(query) : restaurant.cuisine?.toLowerCase().includes(query)) ||
              restaurant.address?.toLowerCase().includes(query);
            
            const matchesCuisine = !filters.cuisine || 
              (Array.isArray(restaurant.cuisine) ? restaurant.cuisine.some((c: string) => c.toLowerCase() === filters.cuisine?.toLowerCase()) : restaurant.cuisine?.toLowerCase() === filters.cuisine?.toLowerCase());

            return matchesQuery && matchesCuisine;
          });

          // Map to Store type
          firebaseStores = filteredFirebaseRestaurants.map((restaurant: any) => ({
            id: restaurant.id,
            name: restaurant.name,
            description: restaurant.description || '',
            address: restaurant.address || '',
            location: restaurant.location || { lat: 13.0827, lng: 80.2707 },
            image: restaurant.image || 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80',
            cuisine: Array.isArray(restaurant.cuisine) ? restaurant.cuisine[0] : (restaurant.cuisine || 'Restaurant'),
            rating: restaurant.rating || 4.5,
            distance: 0.5,
            activeBags: 0
          }));

          // Filter bags
          filteredBags = firebaseItems
            .filter((item: any) => validRestaurantIds.has(item.restaurantId))
            .filter((item: any) => {
              const matchesQuery = !query ||
                item.title.toLowerCase().includes(query) ||
                item.restaurantName.toLowerCase().includes(query) ||
                item.description?.toLowerCase().includes(query) ||
                item.contents?.some((content: string) => content.toLowerCase().includes(query));
              
              const matchesPrice = !filters.maxPrice || item.price <= filters.maxPrice;
              
              const matchesStore = filteredFirebaseRestaurants.some((store: any) => store.id === item.restaurantId);

              return matchesQuery && matchesPrice && matchesStore;
            })
            .map((item: any) => ({
              id: item.id,
              storeId: item.restaurantId,
              storeName: item.restaurantName,
              title: item.title,
              description: item.description,
              contents: item.contents || [],
              price: item.price,
              originalPrice: item.originalPrice,
              availableQuantity: item.availableQuantity,
              pickupTimeStart: item.pickupTimeStart,
              pickupTimeEnd: item.pickupTimeEnd,
              image: item.image,
              createdAt: item.createdAt?.toDate ? item.createdAt.toDate().toISOString() : (item.createdAt || new Date().toISOString())
            }));

          // Update active bags count for Firebase stores
          firebaseStores.forEach((store: Store) => {
            store.activeBags = filteredBags.filter((bag: Bag) => bag.storeId === store.id).length;
          });
        }

        // Merge Chennai and Firebase stores (remove duplicates)
        const allStores = [...firebaseStores, ...chennaiStores];
        const uniqueStores = allStores.filter((store, index, self) => 
          index === self.findIndex((s) => s.name.toLowerCase() === store.name.toLowerCase())
        );

        setStores(uniqueStores);
        setBags(filteredBags);
      } catch (error) {
        console.error('Error performing search:', error);
      }
    };

    // Debounce search for better performance
    const timeoutId = setTimeout(performSearch, 300);
    return () => clearTimeout(timeoutId);
  }, [filters]);

  const handleSearch = () => {
    // Trigger search manually (already handled by useEffect above)
    // This is for backwards compatibility with the Search button
  };

  const handleStoreClick = (storeId: string) => {
    navigate(`/store/${storeId}`);
  };

  const cuisines = ['All', 'South Indian', 'North Indian', 'Chettinad', 'Kerala', 'Biryani', 'Vegetarian', 'Seafood', 'Sweets'];

  if (isLoading) {
    return <Loading fullScreen text="Loading stores..." />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white overflow-hidden">
        {/* Rotating Food Images Background */}
        <HeroImageCarousel />
        
        <div className="relative container-custom py-16 md:py-20">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-block bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-semibold mb-6 border border-white/20">
                <span className="flex items-center gap-2">
                  <span>🌍</span>
                  Join 50,000+ users fighting food waste
                </span>
              </div>
              
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                Save Food, Save Money,<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-300 to-emerald-300">
                  Save the Planet
                </span>
              </h1>
              
              <p className="text-base md:text-lg text-primary-100 mb-10 max-w-2xl mx-auto">
                Discover surplus food bags from local restaurants and stores at amazing prices.
                <span className="block mt-1 text-white/90 font-semibold">Up to 70% off retail prices!</span>
              </p>
            </motion.div>
          </div>
        </div>
        
        {/* Wave separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 120L60 110C120 100 240 80 360 75C480 70 600 80 720 85C840 90 960 90 1080 80C1200 70 1320 50 1380 40L1440 30V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="rgb(249 250 251)" />
          </svg>
        </div>
      </div>

      {/* Search Bar - Positioned Below Hero */}
      <div className="bg-gray-50 -mt-8 relative z-10">
        <div className="container-custom pb-8">
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="bg-white rounded-xl shadow-2xl p-4 md:p-6 max-w-4xl mx-auto border-2 border-gray-100">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex-1 relative">
                    <Input
                      placeholder="Search stores, food items, or cuisine..."
                      value={filters.query}
                      onChange={(e) => setFilters({ ...filters, query: e.target.value })}
                      leftIcon={<Search className="h-5 w-5 text-gray-400" />}
                      className="border-gray-300 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                    />
                  </div>
                  <div className="flex gap-3">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button
                        variant="outline"
                        onClick={() => setShowFilters(!showFilters)}
                        className="bg-white/90 backdrop-blur-sm hover:bg-white border-2 border-primary-200 hover:border-primary-300 font-semibold transition-all duration-300"
                      >
                        <Filter className="h-5 w-5 mr-2" />
                        Filters
                        {showFilters && (
                          <motion.div
                            initial={{ rotate: 180 }}
                            animate={{ rotate: 0 }}
                            className="ml-1"
                          >
                            <ChevronDown className="h-4 w-4" />
                          </motion.div>
                        )}
                      </Button>
                    </motion.div>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button
                        variant="primary"
                        onClick={handleSearch}
                        className="bg-gradient-to-r from-primary-600 via-primary-700 to-purple-700 hover:from-primary-700 hover:via-primary-800 hover:to-purple-800 shadow-xl hover:shadow-2xl font-semibold transition-all duration-300 relative overflow-hidden"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                        <span className="relative z-10">Search</span>
                      </Button>
                    </motion.div>
                  </div>
                </div>

              {/* Filters Panel */}
              {showFilters && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="mt-4 pt-4 border-t border-primary-200/30 overflow-hidden"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                    >
                      <label className="block text-sm font-semibold text-gray-800 mb-3">
                        🍽️ Cuisine Type
                      </label>
                      <select
                        value={filters.cuisine || ''}
                        onChange={(e) => setFilters({ ...filters, cuisine: e.target.value })}
                        className="w-full px-4 py-3 border-2 border-primary-200 rounded-xl focus:ring-2 focus:ring-primary-400 focus:border-primary-400 bg-white/80 backdrop-blur-sm transition-all duration-200 hover:border-primary-300"
                      >
                        {cuisines.map((cuisine) => (
                          <option key={cuisine} value={cuisine === 'All' ? '' : cuisine}>
                            {cuisine}
                          </option>
                        ))}
                      </select>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <label className="block text-sm font-semibold text-gray-800 mb-3">
                        📍 Max Distance (mi)
                      </label>
                      <input
                        type="number"
                        value={filters.maxDistance || ''}
                        onChange={(e) =>
                          setFilters({ ...filters, maxDistance: Number(e.target.value) || undefined })
                        }
                        placeholder="Any distance"
                        className="w-full px-4 py-3 border-2 border-primary-200 rounded-xl focus:ring-2 focus:ring-primary-400 focus:border-primary-400 bg-white/80 backdrop-blur-sm transition-all duration-200 hover:border-primary-300"
                      />
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      <label className="block text-sm font-semibold text-gray-800 mb-3">
                        💰 Max Price (₹)
                      </label>
                      <input
                        type="number"
                        value={filters.maxPrice || ''}
                        onChange={(e) =>
                          setFilters({ ...filters, maxPrice: Number(e.target.value) || undefined })
                        }
                        placeholder="Any price"
                        className="w-full px-4 py-3 border-2 border-primary-200 rounded-xl focus:ring-2 focus:ring-primary-400 focus:border-primary-400 bg-white/80 backdrop-blur-sm transition-all duration-200 hover:border-primary-300"
                      />
                    </motion.div>
                  </div>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="mt-6 flex justify-end"
                  >
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setFilters({ query: '', cuisine: '', maxPrice: undefined, maxDistance: undefined });
                      }}
                      className="bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 hover:border-red-300 transition-all duration-200"
                    >
                      <X className="h-4 w-4 mr-2" />
                      Clear Filters
                    </Button>
                  </motion.div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container-custom py-8">
        {/* Toggle Map View */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {stores.length} Store{stores.length !== 1 ? 's' : ''} • {bags.length} Bag{bags.length !== 1 ? 's' : ''} Available
            </h2>
            <p className="text-gray-600 mt-1">
              {filters.query ? (
                <span>
                  Search results for "<strong>{filters.query}</strong>" 
                  {filters.cuisine && <span> in <strong>{filters.cuisine}</strong></span>}
                </span>
              ) : (
                'Browse available surplus food near you'
              )}
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowMap(!showMap)}
          >
            <MapPin className="h-4 w-4 mr-2" />
            {showMap ? 'Hide Map' : 'Show Map'}
          </Button>
        </div>

        {/* Map View */}
        {showMap && (
          <div className="mb-8">
            <MapView
              stores={[
                // Always show Chennai restaurants on map
                ...chennaiRestaurants.map((restaurant, index) => ({
                  id: `chennai-${index}`,
                  name: restaurant.name,
                  description: restaurant.description,
                  address: restaurant.address,
                  location: restaurant.location,
                  image: restaurant.image,
                  cuisine: Array.isArray(restaurant.cuisine) ? restaurant.cuisine[0] : restaurant.cuisine[0],
                  rating: restaurant.rating,
                  distance: 0.5,
                  activeBags: 0
                })),
                // Also include any Firebase stores
                ...stores.filter(store => !store.id.startsWith('chennai-'))
              ]}
              center={[13.0827, 80.2707]} // Chennai center
              zoom={12}
              height="500px"
              onStoreClick={handleStoreClick}
            />
          </div>
        )}

        {/* Available Bags Section */}
        <section className="mb-12">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Available Food Bags</h3>
          {bags.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bags.map((bag) => (
                <BagCard key={bag.id} bag={bag} />
              ))}
            </div>
          ) : (
            <Card variant="outlined" padding="lg">
              <div className="text-center py-8">
                <p className="text-gray-500">No bags available at the moment</p>
              </div>
            </Card>
          )}
        </section>

        {/* Features Section */}
        <section className="my-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-purple-600">ThriftPantry</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join thousands of conscious consumers making a real difference for our planet
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group"
            >
              <Card variant="elevated" padding="xl" className="text-center h-full bg-gradient-to-br from-green-50 via-white to-green-100 border-2 border-green-200/50 hover:border-green-300 hover:shadow-2xl transition-all duration-500 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-green-400/5 to-green-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl"
                  >
                    <Leaf className="h-10 w-10 text-white" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-green-700 transition-colors duration-300">Reduce Food Waste</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Help prevent perfectly good food from going to landfills. Every bag saves approximately <span className="font-semibold text-green-600">2.5kg of CO₂ emissions</span>.
                  </p>
                </div>
              </Card>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group"
            >
              <Card variant="elevated" padding="xl" className="text-center h-full bg-gradient-to-br from-primary-50 via-white to-primary-100 border-2 border-primary-200/50 hover:border-primary-300 hover:shadow-2xl transition-all duration-500 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-400/5 to-primary-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="w-20 h-20 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl"
                  >
                    <DollarSign className="h-10 w-10 text-white" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-primary-700 transition-colors duration-300">Save Money</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Get quality food at up to <span className="font-semibold text-primary-600">70% off retail prices</span>. The average user saves <span className="font-semibold text-primary-600">₹200+ per month</span> on groceries.
                  </p>
                </div>
              </Card>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group"
            >
              <Card variant="elevated" padding="xl" className="text-center h-full bg-gradient-to-br from-blue-50 via-white to-blue-100 border-2 border-blue-200/50 hover:border-blue-300 hover:shadow-2xl transition-all duration-500 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400/5 to-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl"
                  >
                    <Users className="h-10 w-10 text-white" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-700 transition-colors duration-300">Support Local</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Help local restaurants and stores reduce waste while supporting your <span className="font-semibold text-blue-600">community's businesses</span>.
                  </p>
                </div>
              </Card>
            </motion.div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="my-20 bg-gradient-to-br from-primary-50 via-white to-primary-100 rounded-3xl py-16 px-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-100/20 to-purple-100/20"></div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16 relative z-10"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              What Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-purple-600">Community</span> Says
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real stories from people making a difference every day
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 relative z-10">
            {[
              {
                name: 'Sarah Johnson',
                role: 'Regular Customer',
                image: 'https://i.pravatar.cc/150?img=1',
                rating: 5,
                text: 'ThriftPantry has been a game-changer! I save money and feel great knowing I\'m helping reduce food waste. The quality is always excellent!',
              },
              {
                name: 'Michael Chen',
                role: 'Business Owner',
                image: 'https://i.pravatar.cc/150?img=33',
                rating: 5,
                text: 'As a restaurant owner, ThriftPantry helps us reduce waste and connect with conscious customers. It\'s been fantastic for our business!',
              },
              {
                name: 'Emily Rodriguez',
                role: 'Student',
                image: 'https://i.pravatar.cc/150?img=5',
                rating: 5,
                text: 'Perfect for students on a budget! I discover new restaurants and get amazing food at prices I can afford. Highly recommend!',
              },
            ].map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group"
              >
                <Card variant="elevated" padding="xl" className="h-full bg-white/80 backdrop-blur-sm border-2 border-white/50 hover:border-primary-200 hover:shadow-2xl transition-all duration-500 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-50/50 to-purple-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative z-10">
                    <div className="flex items-center mb-6">
                      <div className="relative">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-16 h-16 rounded-full object-cover mr-4 border-4 border-white shadow-lg group-hover:shadow-xl transition-shadow duration-300"
                        />
                        <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                          <CheckCircle2 className="h-4 w-4 text-white" />
                        </div>
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 text-lg group-hover:text-primary-700 transition-colors duration-300">{testimonial.name}</h4>
                        <p className="text-sm text-gray-600 font-medium">{testimonial.role}</p>
                      </div>
                    </div>
                    <div className="flex mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.5 + i * 0.1 }}
                        >
                          <Star className="h-5 w-5 text-yellow-400 fill-current" />
                        </motion.div>
                      ))}
                    </div>
                    <div className="mb-4">
                      <Quote className="h-10 w-10 text-primary-200 mb-3" />
                      <p className="text-gray-700 italic leading-relaxed">{testimonial.text}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Stats Section */}
        <section className="my-16">
          <Card variant="elevated" padding="lg" className="bg-gradient-to-r from-primary-600 to-primary-700 text-white">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold mb-2">10,000+</div>
                <div className="text-primary-100">Bags Saved</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">500+</div>
                <div className="text-primary-100">Partner Stores</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">25,000+</div>
                <div className="text-primary-100">Happy Users</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">25 Tons</div>
                <div className="text-primary-100">CO2 Saved</div>
              </div>
            </div>
          </Card>
        </section>

      </div>
    </div>
  );
};

export default Home;

