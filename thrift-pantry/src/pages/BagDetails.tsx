import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Package, MapPin, Check, Calendar } from 'lucide-react';
import { toast } from 'react-toastify';
import Button from '../components/Button';
import Card from '../components/Card';
import Loading from '../components/Loading';
import Modal from '../components/Modal';
import MapView from '../components/MapView';
import { useAuth } from '../contexts/AuthContext';
import { BagDetails as BagDetailsType } from '../types';
import { formatCurrency, formatTime, formatDate } from '../utils/formatters';
import { getItem, getRestaurant, createReservation } from '../services/firestore';

const BagDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [isReserving, setIsReserving] = useState(false);
  const [bag, setBag] = useState<BagDetailsType | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [pickupCode, setPickupCode] = useState('');

  useEffect(() => {
    const loadBagDetails = async () => {
      setIsLoading(true);
      try {
        if (!id) {
          console.error('No bag ID provided');
          toast.error('Invalid bag ID');
          setIsLoading(false);
          return;
        }
        
        console.log('Loading bag with ID:', id);
        
        // Load item from Firebase
        const item = await getItem(id);
        console.log('Loaded item:', item);
        
        if (!item) {
          console.error('Item not found for ID:', id);
          toast.error('Item not found');
          setIsLoading(false);
          return;
        }
        
        // Load restaurant details
        const restaurantId = (item as any).restaurantId;
        console.log('Loading restaurant with ID:', restaurantId);
        
        if (!restaurantId) {
          console.error('No restaurant ID in item');
          toast.error('Invalid item data');
          setIsLoading(false);
          return;
        }
        
        const restaurant = await getRestaurant(restaurantId);
        console.log('Loaded restaurant:', restaurant);
        
        if (!restaurant) {
          console.error('Restaurant not found for ID:', restaurantId);
          toast.error('Restaurant not found');
          setIsLoading(false);
          return;
        }
        
        // Map to BagDetails type
        const bagDetails: BagDetailsType = {
          id: item.id,
          storeId: restaurantId,
          storeName: (item as any).restaurantName || restaurant.name,
          title: (item as any).title,
          description: (item as any).description,
          contents: (item as any).contents || [],
          price: (item as any).price,
          originalPrice: (item as any).originalPrice,
          availableQuantity: (item as any).availableQuantity,
          pickupTimeStart: (item as any).pickupTimeStart,
          pickupTimeEnd: (item as any).pickupTimeEnd,
          image: (item as any).image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80',
          createdAt: (item as any).createdAt,
          store: {
            id: restaurant.id,
            name: restaurant.name,
            description: restaurant.description || '',
            address: restaurant.address || '',
            location: restaurant.location || { lat: 13.0827, lng: 80.2707 },
            image: restaurant.image || '',
            cuisine: Array.isArray(restaurant.cuisine) ? restaurant.cuisine[0] : 'Restaurant',
            rating: restaurant.rating || 4.5,
            distance: 0.5,
            activeBags: 1
          }
        };
        
        console.log('Setting bag details:', bagDetails);
        setBag(bagDetails);
      } catch (error) {
        console.error('Error loading bag details:', error);
        toast.error('Failed to load item details. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };

    loadBagDetails();
  }, [id]);

  const handleReserve = async () => {
    if (!isAuthenticated) {
      toast.info('Please login to reserve a bag');
      navigate('/login');
      return;
    }

    if (user?.role === 'business') {
      toast.error('Business accounts cannot reserve bags');
      return;
    }

    if (!bag) return;

    setIsReserving(true);
    try {
      if (!user?.id) {
        toast.error('User not found');
        return;
      }
      
      // Generate 6-digit alphanumeric pickup code
      const code = Math.random().toString(36).substring(2, 8).toUpperCase();
      
      // Create reservation in Firebase reservations collection
      const reservationData = {
        bagId: bag.id,
        userId: user.id,
        customerName: user.name || user.email || 'Customer',
        customerEmail: user.email || '',
        customerPhone: (user as any).phone || '',
        restaurantId: bag.storeId,
        restaurantName: bag.storeName,
        branchName: bag.store?.branchName || '',
        status: 'pending' as const,
        quantity: quantity,
        totalPrice: bag.price * quantity,
        pickupCode: code,
        reservedAt: new Date().toISOString(),
        pickupTime: `${bag.pickupTimeStart} - ${bag.pickupTimeEnd}`,
        bag: {
          id: bag.id,
          storeId: bag.storeId,
          storeName: bag.storeName,
          title: bag.title,
          description: bag.description,
          contents: bag.contents,
          price: bag.price,
          originalPrice: bag.originalPrice,
          availableQuantity: bag.availableQuantity,
          image: bag.image,
          pickupTimeStart: bag.pickupTimeStart,
          pickupTimeEnd: bag.pickupTimeEnd,
          createdAt: bag.createdAt
        }
      };
      
      console.log('📝 Creating reservation with data:', reservationData);
      console.log('🏪 Restaurant ID for reservation:', bag.storeId);
      await createReservation(reservationData);
      console.log('✅ Reservation created successfully');
      setPickupCode(code);
      
      toast.success('Bag reserved successfully!');
      setShowSuccessModal(true);
    } catch (error) {
      console.error('Error reserving bag:', error);
      toast.error('Failed to reserve bag. Please try again.');
    } finally {
      setIsReserving(false);
    }
  };

  if (isLoading) {
    return <Loading fullScreen text="Loading bag details..." />;
  }

  if (!bag) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card variant="elevated" padding="lg">
          <div className="text-center py-8">
            <p className="text-gray-600 mb-4">Bag not found</p>
            <Button variant="primary" onClick={() => navigate('/home')}>
              Back to Home
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  let discountPercentage = 0;
  let totalPrice = 0;
  
  try {
    discountPercentage = Math.round(((bag.originalPrice - bag.price) / bag.originalPrice) * 100);
    totalPrice = bag.price * quantity;
  } catch (error) {
    console.error('Error calculating prices:', error);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Back Button */}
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

      <div className="container-custom py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image */}
            <Card variant="elevated" padding="none" className="overflow-hidden">
              <div className="relative h-96">
                <img
                  src={bag.image}
                  alt={bag.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-primary-600 text-white px-4 py-2 rounded-full text-lg font-bold">
                  {discountPercentage}% OFF
                </div>
                {bag.availableQuantity <= 3 && (
                  <div className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-full text-sm font-medium">
                    Only {bag.availableQuantity} left!
                  </div>
                )}
              </div>
            </Card>

            {/* Details */}
            <Card variant="elevated" padding="lg">
              <div className="mb-6">
                <div className="flex items-start justify-between mb-2">
                  <h1 className="text-3xl font-bold text-gray-900">{bag.title}</h1>
                </div>
                <p className="text-gray-600 text-lg">{bag.description}</p>
              </div>

              {/* Contents */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">What's Inside</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {bag.contents.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center space-x-2 text-gray-700"
                    >
                      <Check className="h-5 w-5 text-primary-600 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pickup Information */}
              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Pickup Information</h3>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <Clock className="h-5 w-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="font-medium text-gray-900">Pickup Time</p>
                      <p className="text-gray-600">
                        {formatTime(bag.pickupTimeStart)} - {formatTime(bag.pickupTimeEnd)}
                      </p>
                      <p className="text-sm text-gray-500">{formatDate(bag.pickupTimeStart)}</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <MapPin className="h-5 w-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="font-medium text-gray-900">{bag.store.name}</p>
                      <p className="text-gray-600">{bag.store.address}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Store Map */}
            <Card variant="elevated" padding="md">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Store Location</h3>
              <MapView
                stores={[bag.store]}
                center={[bag.store.location.lat, bag.store.location.lng]}
                zoom={15}
                height="300px"
              />
            </Card>
          </div>

          {/* Sidebar - Reservation */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <Card variant="elevated" padding="lg">
                <div className="mb-6">
                  <div className="flex items-baseline space-x-3 mb-2">
                    <span className="text-4xl font-bold text-primary-600">
                      {formatCurrency(bag.price)}
                    </span>
                    <span className="text-xl text-gray-400 line-through">
                      {formatCurrency(bag.originalPrice)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">per bag</p>
                </div>

                {/* Quantity Selector */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Quantity
                  </label>
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                      disabled={quantity <= 1}
                    >
                      -
                    </button>
                    <span className="text-2xl font-semibold text-gray-900 w-12 text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(Math.min(bag.availableQuantity, quantity + 1))}
                      className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                      disabled={quantity >= bag.availableQuantity}
                    >
                      +
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    {bag.availableQuantity} bags available
                  </p>
                </div>

                {/* Total */}
                <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-semibold">{formatCurrency(totalPrice)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-green-600">
                    <span>You Save</span>
                    <span className="font-semibold">
                      {formatCurrency((bag.originalPrice - bag.price) * quantity)}
                    </span>
                  </div>
                </div>

                {/* Reserve Button */}
                <Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  onClick={handleReserve}
                  isLoading={isReserving}
                  disabled={bag.availableQuantity === 0}
                >
                  {bag.availableQuantity === 0 ? 'Sold Out' : 'Reserve Now'}
                </Button>

                {/* Info */}
                <div className="mt-6 space-y-3 text-sm text-gray-600">
                  <div className="flex items-start space-x-2">
                    <Package className="h-4 w-4 mt-0.5 text-primary-600 flex-shrink-0" />
                    <p>Pick up during the specified time window</p>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Check className="h-4 w-4 mt-0.5 text-primary-600 flex-shrink-0" />
                    <p>Show your pickup code at the store</p>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Calendar className="h-4 w-4 mt-0.5 text-primary-600 flex-shrink-0" />
                    <p>No cancellation fee if plans change</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      <Modal
        isOpen={showSuccessModal}
        onClose={() => {
          setShowSuccessModal(false);
          navigate('/profile');
        }}
        title="Reservation Confirmed!"
      >
        <div className="text-center py-6">
          <div className="mb-6">
            <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <Check className="h-10 w-10 text-green-600" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            Your bag is reserved!
          </h3>
          <p className="text-gray-600 mb-6">
            Show this code at pickup
          </p>
          <div className="bg-gray-100 rounded-lg p-6 mb-6">
            <p className="text-sm text-gray-600 mb-2">Pickup Code</p>
            <p className="text-4xl font-bold text-primary-600 tracking-wider">
              {pickupCode}
            </p>
          </div>
          <div className="space-y-2 text-left bg-primary-50 p-4 rounded-lg mb-6">
            <p className="text-sm text-gray-700">
              <strong>Pickup Time:</strong> {formatTime(bag.pickupTimeStart)} - {formatTime(bag.pickupTimeEnd)}
            </p>
            <p className="text-sm text-gray-700">
              <strong>Location:</strong> {bag.store.name}
            </p>
            <p className="text-sm text-gray-700">
              <strong>Total:</strong> {formatCurrency(totalPrice)}
            </p>
          </div>
          <div className="flex space-x-3">
            <Button
              variant="outline"
              fullWidth
              onClick={() => navigate('/home')}
            >
              Back to Home
            </Button>
            <Button
              variant="primary"
              fullWidth
              onClick={() => navigate('/profile')}
            >
              View Reservations
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default BagDetails;

