import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Phone, Mail, Clock, Star, Globe } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import BagCard from '../components/BagCard';
import MapView from '../components/MapView';
import Loading from '../components/Loading';
import ReviewsSection from '../components/ReviewsSection';
import ReviewForm from '../components/ReviewForm';
import { Store, Bag, Review } from '../types';
import { expandedStores, expandedBags } from '../utils/expandedMockData';
import { getRestaurant, getItemsByRestaurant, getRestaurantReviews, createReview, getBranchesByBrandName } from '../services/firestore';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-toastify';

const StoreDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [store, setStore] = useState<Store | null>(null);
  const [allBranches, setAllBranches] = useState<any[]>([]);
  const [selectedBranch, setSelectedBranch] = useState<string>('');
  const [storeBags, setStoreBags] = useState<Bag[]>([]);
  const [allBags, setAllBags] = useState<Bag[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const [activeTab, setActiveTab] = useState<'bags' | 'about' | 'reviews'>('bags');

  useEffect(() => {
    const loadStoreDetails = async () => {
      setIsLoading(true);
      try {
        // Try to load from Firebase first
        const restaurantData = await getRestaurant(id!);
        
        if (restaurantData) {
          const brandName = restaurantData.brandName || restaurantData.name;
          
          // Load all branches of this brand
          const branches = await getBranchesByBrandName(brandName);
          setAllBranches(branches);
          
          // Set the current restaurant as selected branch
          setSelectedBranch(id!);
          
          // Map restaurant data to Store type
          setStore({
            id: restaurantData.id,
            name: restaurantData.name,
            brandName: restaurantData.brandName,
            branchName: restaurantData.branchName,
            description: restaurantData.description || '',
            address: restaurantData.address || '',
            location: restaurantData.location || { lat: 13.0827, lng: 80.2707 },
            image: restaurantData.image || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80',
            cuisine: restaurantData.cuisine?.[0] || '',
            rating: restaurantData.rating || 4.5,
            activeBags: 0
          } as Store);

          // Load all items from all branches
          const allBranchBags: Bag[] = [];
          for (const branch of branches) {
            const items = await getItemsByRestaurant(branch.id);
            const branchData = branch as any;
            const mappedBags = items.map((item: any) => ({
              id: item.id,
              storeId: branch.id,
              storeName: branchData.name || restaurantData.name,
              title: item.title,
              description: item.description,
              contents: item.contents || [],
              price: item.price,
              originalPrice: item.originalPrice,
              availableQuantity: item.availableQuantity,
              pickupTimeStart: item.pickupTimeStart,
              pickupTimeEnd: item.pickupTimeEnd,
              image: item.image,
              createdAt: item.createdAt
            }));
            allBranchBags.push(...mappedBags);
          }
          
          setAllBags(allBranchBags);
          // Initially show bags from current branch
          setStoreBags(allBranchBags.filter(bag => bag.storeId === id));

          // Load reviews from Firebase
          const restaurantReviews = await getRestaurantReviews(id!);
          const mappedReviews = restaurantReviews.map((review: any) => ({
            ...review,
            storeId: id!,
            date: review.createdAt,
            helpful: 0
          }));
          setReviews(mappedReviews as Review[]);
        } else {
          // Fallback to mock data
          const foundStore = expandedStores.find((s) => s.id === id);
          const bags = expandedBags.filter((b) => b.storeId === id);
          
          if (foundStore) {
            setStore(foundStore);
            setStoreBags(bags);
          }
        }
      } catch (error) {
        console.error('Error loading store details:', error);
        
        // Fallback to mock data on error
        const foundStore = expandedStores.find((s) => s.id === id);
        const bags = expandedBags.filter((b) => b.storeId === id);
        
        if (foundStore) {
          setStore(foundStore);
          setStoreBags(bags);
        }
      } finally {
        setIsLoading(false);
      }
    };

    loadStoreDetails();
  }, [id]);

  // Handle branch selection
  const handleBranchChange = (branchId: string) => {
    setSelectedBranch(branchId);
    // Filter bags for selected branch
    const filteredBags = allBags.filter(bag => bag.storeId === branchId);
    setStoreBags(filteredBags);
    
    // Update store location for map
    const selectedBranchData = allBranches.find(b => b.id === branchId);
    if (selectedBranchData && store) {
      setStore({
        ...store,
        location: selectedBranchData.location || store.location,
        address: selectedBranchData.address || store.address,
        branchName: selectedBranchData.branchName
      });
    }
  };

  const handleSubmitReview = async (rating: number, comment: string) => {
    if (!isAuthenticated || !user) {
      toast.error('Please login to submit a review');
      navigate('/login');
      return;
    }

    if (!id) return;

    setIsSubmittingReview(true);
    try {
      await createReview({
        restaurantId: id,
        userId: user.id,
        userName: user.name || user.email || 'Anonymous',
        userEmail: user.email || '',
        rating,
        comment,
      });

      toast.success('Review submitted successfully!');
      
      // Reload reviews
      const restaurantReviews = await getRestaurantReviews(id);
      const mappedReviews = restaurantReviews.map((review: any) => ({
        ...review,
        storeId: id!,
        date: review.createdAt,
        helpful: 0
      }));
      setReviews(mappedReviews as Review[]);
    } catch (error) {
      console.error('Error submitting review:', error);
      toast.error('Failed to submit review. Please try again.');
    } finally {
      setIsSubmittingReview(false);
    }
  };

  if (isLoading) {
    return <Loading fullScreen text="Loading store details..." />;
  }

  if (!store) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card variant="elevated" padding="lg">
          <div className="text-center py-8">
            <p className="text-gray-600 mb-4">Store not found</p>
            <Button variant="primary" onClick={() => navigate('/home')}>
              Back to Home
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  const storeReviews = reviews;
  const averageRating = storeReviews.length > 0
    ? storeReviews.reduce((sum, r) => sum + r.rating, 0) / storeReviews.length
    : 0;

  const daysOfWeek = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="container-custom py-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back
          </button>
        </div>
      </div>

      {/* Store Hero */}
      <div className="relative h-80">
        <img
          src={store.image}
          alt={store.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 container-custom py-6 text-white">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">{store.name}</h1>
              <p className="text-lg text-gray-200 mb-3">{store.description}</p>
              <div className="flex items-center space-x-4 text-sm">
                {store.cuisine && (
                  <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                    {store.cuisine}
                  </span>
                )}
                {store.rating && (
                  <div className="flex items-center">
                    <Star className="h-4 w-4 fill-current text-yellow-400 mr-1" />
                    <span>{store.rating.toFixed(1)}</span>
                  </div>
                )}
                {store.distance !== undefined && (
                  <span>{store.distance.toFixed(1)} mi away</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container-custom py-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Main Content - Menu Items (60% = 3/5 columns) */}
          <div className="lg:col-span-3">
            {/* Tabs */}
            <div className="flex space-x-2 mb-6 bg-white rounded-lg p-1 shadow-sm">
              <button
                onClick={() => setActiveTab('bags')}
                className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
                  activeTab === 'bags'
                    ? 'bg-primary-600 text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Available Bags ({storeBags.length})
              </button>
              <button
                onClick={() => setActiveTab('about')}
                className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
                  activeTab === 'about'
                    ? 'bg-primary-600 text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                About
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
                  activeTab === 'reviews'
                    ? 'bg-primary-600 text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Reviews ({storeReviews.length})
              </button>
            </div>

            {/* Tab Content */}
            {activeTab === 'bags' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Available Bags</h2>
                  {allBranches.length > 1 && (
                    <div className="flex items-center gap-3">
                      <label className="text-sm font-medium text-gray-700">Select Branch:</label>
                      <select
                        value={selectedBranch}
                        onChange={(e) => handleBranchChange(e.target.value)}
                        className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-sm font-medium"
                      >
                        {allBranches.map((branch) => (
                          <option key={branch.id} value={branch.id}>
                            {branch.branchName || branch.address}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>
                {storeBags.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {storeBags.map((bag) => (
                      <BagCard key={bag.id} bag={bag} />
                    ))}
                  </div>
                ) : (
                  <Card variant="outlined" padding="lg">
                    <div className="text-center py-12">
                      <p className="text-gray-600">No bags available at the moment</p>
                      <p className="text-sm text-gray-500 mt-2">
                        Check back later or explore other stores
                      </p>
                    </div>
                  </Card>
                )}
              </div>
            )}

            {activeTab === 'about' && (
              <div className="space-y-6">
                <Card variant="elevated" padding="lg">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">About {store.name}</h3>
                  <p className="text-gray-700">{store.description}</p>
                </Card>

                {store.hours && (
                  <Card variant="elevated" padding="lg">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                      <Clock className="h-5 w-5 mr-2" />
                      Opening Hours
                    </h3>
                    <div className="space-y-2">
                      {daysOfWeek.map((day) => {
                        const hours = store.hours?.[day as keyof typeof store.hours];
                        return (
                          <div key={day} className="flex justify-between text-sm">
                            <span className="text-gray-600 capitalize">{day}</span>
                            <span className="font-medium text-gray-900">
                              {hours || 'Closed'}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </Card>
                )}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-8">
                {/* Write a Review Section */}
                {isAuthenticated && user?.role !== 'business' && (
                  <Card variant="elevated" padding="lg">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Write a Review</h3>
                    <ReviewForm
                      onSubmit={handleSubmitReview}
                      isSubmitting={isSubmittingReview}
                    />
                  </Card>
                )}

                {/* Reviews List */}
                <ReviewsSection
                  reviews={storeReviews}
                  averageRating={averageRating}
                  totalReviews={storeReviews.length}
                />
              </div>
            )}
          </div>

          {/* Sidebar - Map and Contact (40% = 2/5 columns) */}
          <div className="lg:col-span-2">
            <div className="sticky top-24 space-y-6">
              {/* Map - Show all branches */}
              <Card variant="elevated" padding="lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  {allBranches.length > 1 ? 'All Branch Locations' : 'Location'}
                </h3>
                <MapView
                  stores={allBranches.length > 1 ? allBranches.map(b => ({
                    id: b.id,
                    name: b.name,
                    description: b.description || '',
                    address: b.address || '',
                    location: b.location || { lat: 13.0827, lng: 80.2707 },
                    image: b.image || '',
                    cuisine: b.cuisine?.[0] || '',
                    rating: b.rating || 4.5,
                    activeBags: 0
                  })) : [store]}
                  center={[store.location.lat, store.location.lng]}
                  zoom={allBranches.length > 1 ? 12 : 15}
                  height="400px"
                  onStoreClick={(storeId) => navigate(`/store/${storeId}`)}
                />
              </Card>
              {/* Contact Information */}
              <Card variant="elevated" padding="lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <MapPin className="h-5 w-5 text-gray-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Address</p>
                      <p className="text-sm text-gray-600">{store.address}</p>
                    </div>
                  </div>

                  {store.phone && (
                    <div className="flex items-center space-x-3">
                      <Phone className="h-5 w-5 text-gray-400 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">Phone</p>
                        <a
                          href={`tel:${store.phone}`}
                          className="text-sm text-primary-600 hover:text-primary-700"
                        >
                          {store.phone}
                        </a>
                      </div>
                    </div>
                  )}

                  {store.email && (
                    <div className="flex items-center space-x-3">
                      <Mail className="h-5 w-5 text-gray-400 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">Email</p>
                        <a
                          href={`mailto:${store.email}`}
                          className="text-sm text-primary-600 hover:text-primary-700"
                        >
                          {store.email}
                        </a>
                      </div>
                    </div>
                  )}

                  {store.website && (
                    <div className="flex items-center space-x-3">
                      <Globe className="h-5 w-5 text-gray-400 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">Website</p>
                        <a
                          href={store.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-primary-600 hover:text-primary-700"
                        >
                          Visit Website
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </Card>

              {/* Quick Stats */}
              <Card variant="elevated" padding="lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Active Bags</span>
                    <span className="text-lg font-semibold text-primary-600">
                      {storeBags.length}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Average Rating</span>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 fill-current text-yellow-400 mr-1" />
                      <span className="text-lg font-semibold text-gray-900">
                        {averageRating.toFixed(1)}
                      </span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Total Reviews</span>
                    <span className="text-lg font-semibold text-gray-900">
                      {storeReviews.length}
                    </span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoreDetails;

