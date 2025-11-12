import React, { useState, useEffect } from 'react';
import { Package, Clock, MapPin, CheckCircle2, XCircle, AlertCircle, Calendar, Filter, Copy, Check } from 'lucide-react';
import { toast } from 'react-toastify';
import Card from '../components/Card';
import Button from '../components/Button';
import Loading from '../components/Loading';
import { useAuth } from '../contexts/AuthContext';
import { Reservation } from '../types';
import { getUserReservations } from '../services/firestore';
import { formatCurrency, formatDateTime, formatTime } from '../utils/formatters';

const Reservations: React.FC = () => {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [activeTab, setActiveTab] = useState<'current' | 'history'>('current');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    toast.success('Pickup code copied to clipboard!');
    setTimeout(() => setCopiedCode(null), 2000);
  };

  useEffect(() => {
    const loadReservations = async () => {
      if (!user?.id) {
        setIsLoading(false);
        return;
      }
      
      setIsLoading(true);
      try {
        // Load reservations from Firestore
        const userReservations = await getUserReservations(user.id) as Reservation[];
        console.log('Loaded reservations:', userReservations);
        setReservations(userReservations);
      } catch (error) {
        console.error('Error loading reservations:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadReservations();
  }, [user]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle2 className="h-5 w-5 text-green-500" />;
      case 'completed':
        return <CheckCircle2 className="h-5 w-5 text-blue-500" />;
      case 'cancelled':
        return <XCircle className="h-5 w-5 text-red-500" />;
      default:
        return <AlertCircle className="h-5 w-5 text-yellow-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  const filteredReservations = reservations.filter((reservation) => {
    if (statusFilter === 'all') return true;
    return reservation.status === statusFilter;
  });

  const currentReservations = filteredReservations.filter(
    (r) => r.status === 'pending' || r.status === 'confirmed'
  );
  const pastReservations = filteredReservations.filter(
    (r) => r.status === 'completed' || r.status === 'cancelled'
  );

  if (isLoading) {
    return <Loading fullScreen text="Loading reservations..." />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container-custom py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Reservations</h1>
          <p className="text-gray-600">Track and manage all your food bag reservations</p>
        </div>

        {/* Filters and Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          {/* Stats Cards */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card variant="elevated" padding="md" className="text-center bg-gradient-to-br from-green-50 to-green-100">
                <div className="text-2xl font-bold text-green-600 mb-1">
                  {reservations.filter(r => r.status === 'completed').length}
                </div>
                <div className="text-sm text-green-700">Completed</div>
              </Card>
              <Card variant="elevated" padding="md" className="text-center bg-gradient-to-br from-blue-50 to-blue-100">
                <div className="text-2xl font-bold text-blue-600 mb-1">
                  {reservations.filter(r => r.status === 'confirmed').length}
                </div>
                <div className="text-sm text-blue-700">Confirmed</div>
              </Card>
              <Card variant="elevated" padding="md" className="text-center bg-gradient-to-br from-yellow-50 to-yellow-100">
                <div className="text-2xl font-bold text-yellow-600 mb-1">
                  {reservations.filter(r => r.status === 'pending').length}
                </div>
                <div className="text-sm text-yellow-700">Pending</div>
              </Card>
              <Card variant="elevated" padding="md" className="text-center bg-gradient-to-br from-purple-50 to-purple-100">
                <div className="text-2xl font-bold text-purple-600 mb-1">
                  {formatCurrency(
                    reservations.reduce((sum, r) => {
                      if (r.bag) {
                        return sum + (r.bag.originalPrice - r.bag.price) * r.quantity;
                      }
                      return sum;
                    }, 0)
                  )}
                </div>
                <div className="text-sm text-purple-700">Total Saved</div>
              </Card>
            </div>
          </div>

          {/* Filter */}
          <Card variant="elevated" padding="md">
            <div className="flex items-center mb-3">
              <Filter className="h-4 w-4 mr-2 text-gray-500" />
              <span className="text-sm font-medium text-gray-700">Filter by Status</span>
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Reservations</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </Card>
        </div>

        {/* Tabs */}
        <div className="flex space-x-2 mb-6 bg-white rounded-lg p-1 shadow-sm">
          <button
            onClick={() => setActiveTab('current')}
            className={`flex-1 py-3 px-4 rounded-md font-medium transition-all duration-200 ${
              activeTab === 'current'
                ? 'bg-primary-600 text-white shadow-lg'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            Current Reservations ({currentReservations.length})
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`flex-1 py-3 px-4 rounded-md font-medium transition-all duration-200 ${
              activeTab === 'history'
                ? 'bg-primary-600 text-white shadow-lg'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            History ({pastReservations.length})
          </button>
        </div>

        {/* Reservations List */}
        <div className="space-y-6">
          {(activeTab === 'current' ? currentReservations : pastReservations).length > 0 ? (
            (activeTab === 'current' ? currentReservations : pastReservations).map(
              (reservation) => (
                <Card key={reservation.id} variant="elevated" padding="lg" className="hover:shadow-xl transition-shadow duration-300">
                  <div className="flex flex-col lg:flex-row lg:items-start space-y-4 lg:space-y-0 lg:space-x-6">
                    {/* Image */}
                    {reservation.bag && (
                      <div className="relative">
                        <img
                          src={reservation.bag.image}
                          alt={reservation.bag.title}
                          className="w-full lg:w-40 h-48 lg:h-32 object-cover rounded-lg"
                        />
                        <div className="absolute top-2 right-2">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                              reservation.status
                            )}`}
                          >
                            {reservation.status.charAt(0).toUpperCase() +
                              reservation.status.slice(1)}
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Details */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900 mb-1">
                            {reservation.bag?.title}
                          </h3>
                          <p className="text-sm text-gray-600 flex items-center">
                            <MapPin className="h-3 w-3 mr-1" />
                            {reservation.bag?.storeName}
                          </p>
                        </div>
                        {getStatusIcon(reservation.status)}
                      </div>

                      {/* Info Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div className="flex items-center text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-lg">
                          <Package className="h-4 w-4 mr-2 text-primary-500" />
                          <span>Quantity: {reservation.quantity}</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-lg">
                          <Clock className="h-4 w-4 mr-2 text-primary-500" />
                          <span>
                            {reservation.bag &&
                              `${formatTime(reservation.bag.pickupTimeStart)} - ${formatTime(
                                reservation.bag.pickupTimeEnd
                              )}`}
                          </span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-lg">
                          <Calendar className="h-4 w-4 mr-2 text-primary-500" />
                          <span>
                            {reservation.bag && reservation.bag.pickupTimeStart
                              ? new Date(reservation.bag.pickupTimeStart).toLocaleDateString()
                              : 'Not specified'}
                          </span>
                        </div>
                      </div>

                      {/* Price and Pickup Code Section */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                        <div>
                          <p className="text-sm text-gray-600">Total Amount</p>
                          <p className="text-2xl font-bold text-gray-900">
                            {formatCurrency(reservation.totalPrice)}
                          </p>
                          {reservation.bag && (
                            <p className="text-sm text-green-600 font-medium">
                              You saved {formatCurrency((reservation.bag.originalPrice - reservation.bag.price) * reservation.quantity)}
                            </p>
                          )}
                        </div>
                        
                        {/* Pickup Code - Right Column */}
                        {reservation.pickupCode && (
                          <div className="p-4 bg-gradient-to-r from-primary-50 via-blue-50 to-primary-50 rounded-xl border-2 border-primary-300 shadow-sm">
                            <div className="flex items-center justify-between mb-3">
                              <p className="text-sm text-gray-700 font-semibold flex items-center">
                                <Package className="h-4 w-4 mr-2 text-primary-600" />
                                Pickup Code
                              </p>
                              <button
                                onClick={() => handleCopyCode(reservation.pickupCode)}
                                className="flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-primary-50 text-primary-600 rounded-lg text-xs font-medium transition-all border border-primary-200 hover:border-primary-300 shadow-sm"
                              >
                                {copiedCode === reservation.pickupCode ? (
                                  <>
                                    <Check className="h-3.5 w-3.5" />
                                    Copied!
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-3.5 w-3.5" />
                                    Copy
                                  </>
                                )}
                              </button>
                            </div>
                            <div className="text-center">
                              <p className="text-4xl font-extrabold text-primary-600 tracking-[0.3em] font-mono mb-2">
                                {reservation.pickupCode}
                              </p>
                              <p className="text-xs text-gray-600 font-medium">Show this code at the restaurant</p>
                            </div>
                            <div className="mt-3 pt-3 border-t border-primary-200">
                              <p className="text-xs text-gray-500 text-center">
                                Reserved {formatDateTime(reservation.reservedAt)}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              )
            )
          ) : (
            <Card variant="outlined" padding="lg">
              <div className="text-center py-16">
                <Package className="h-20 w-20 text-gray-300 mx-auto mb-6" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  No {activeTab === 'current' ? 'current' : 'past'} reservations
                </h3>
                <p className="text-gray-600 mb-8 max-w-md mx-auto">
                  {activeTab === 'current'
                    ? 'Start saving food and money by reserving a bag!'
                    : "You haven't completed any reservations yet"}
                </p>
                {activeTab === 'current' && (
                  <Button variant="primary" onClick={() => (window.location.href = '/')}>
                    Browse Available Bags
                  </Button>
                )}
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default Reservations;
