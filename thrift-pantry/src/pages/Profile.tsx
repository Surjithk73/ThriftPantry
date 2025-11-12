import React, { useState, useEffect } from 'react';
import { User, Calendar, Package, Edit3, Camera, Award, TrendingUp, Heart, Settings, LogOut, Copy, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Card from '../components/Card';
import Button from '../components/Button';
import { useAuth } from '../contexts/AuthContext';
import { getUserReservations } from '../services/firestore';
import { Reservation } from '../types';
import { formatCurrency } from '../utils/formatters';

const Profile: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [stats, setStats] = useState({
    totalBags: 0,
    co2Saved: 0,
    moneySaved: 0
  });
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    bio: ''
  });

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    toast.success('Pickup code copied!');
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    // In a real app, this would make an API call
    setIsEditing(false);
    // Show success message or update user context
  };

  useEffect(() => {
    const loadUserData = async () => {
      if (!user?.id) return;
      
      try {
        // Load user's reservations from Firestore
        const userReservations = await getUserReservations(user.id) as Reservation[];
        setReservations(userReservations);
        
        // Calculate stats from actual reservations
        const completedReservations = userReservations.filter(r => r.status === 'completed');
        const totalBags = completedReservations.reduce((sum, r) => sum + r.quantity, 0);
        
        // Calculate money saved (original price - actual price)
        const moneySaved = completedReservations.reduce((sum, r) => {
          if (r.bag) {
            return sum + ((r.bag.originalPrice - r.bag.price) * r.quantity);
          }
          return sum;
        }, 0);
        
        // Estimate CO2 saved (approximately 0.5kg per bag)
        const co2Saved = totalBags * 0.5;
        
        setStats({
          totalBags,
          co2Saved,
          moneySaved
        });
      } catch (error) {
        console.error('Error loading user data:', error);
      }
    };
    
    loadUserData();
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="bg-gradient-to-br from-gray-50 via-white to-gray-100 py-12">
      <div className="container-custom">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">My Profile</h1>
            <p className="text-lg text-gray-600">
              Manage your account settings and view your environmental impact
            </p>
          </div>
          <Button 
            variant="outline" 
            onClick={handleLogout}
            className="border-red-300 text-red-600 hover:bg-red-50 hover:border-red-400"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Profile Card */}
            <div className="lg:col-span-1">
              <Card variant="elevated" padding="lg" className="text-center">
                <div className="relative mb-6">
                  <div className="w-32 h-32 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <User className="h-16 w-16 text-white" />
                  </div>
                  <button className="absolute bottom-2 right-1/2 transform translate-x-6 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:shadow-xl transition-shadow">
                    <Camera className="h-5 w-5 text-gray-600" />
                  </button>
                </div>

                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  {isEditing ? (
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="w-full text-center bg-transparent border-b border-primary-300 focus:border-primary-500 outline-none"
                    />
                  ) : (
                    user?.name || 'User'
                  )}
                </h2>

                <p className="text-gray-600 mb-4">
                  {isEditing ? (
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="w-full text-center bg-transparent border-b border-primary-300 focus:border-primary-500 outline-none"
                    />
                  ) : (
                    user?.email
                  )}
                </p>

                <div className="flex justify-center mb-6">
                  <span className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-green-100 to-green-200 text-green-800 rounded-full text-sm font-medium">
                    <Award className="h-4 w-4 mr-2" />
                    {user?.role === 'user' ? 'Eco-Friendly Customer' : 'Sustainable Business'}
                  </span>
                </div>

                <div className="space-y-3 text-sm text-gray-600 mb-6">
                  <div className="flex items-center justify-center">
                    <Calendar className="h-4 w-4 mr-3 text-primary-500" />
                    <span>Member since {new Date(user?.createdAt || Date.now()).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  {isEditing ? (
                    <>
                      <Button variant="outline" size="sm" onClick={() => setIsEditing(false)}>
                        Cancel
                      </Button>
                      <Button variant="primary" size="sm" onClick={handleSave}>
                        Save Changes
                      </Button>
                    </>
                  ) : (
                    <Button variant="outline" size="sm" onClick={() => setIsEditing(true)} className="w-full">
                      <Edit3 className="h-4 w-4 mr-2" />
                      Edit Profile
                    </Button>
                  )}
                </div>
              </Card>

              {/* Quick Actions */}
              <Card variant="elevated" padding="lg" className="mt-6">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                  <Settings className="h-5 w-5 mr-2" />
                  Quick Actions
                </h3>
                <div className="space-y-3">
                  <Button variant="ghost" size="sm" fullWidth className="justify-start">
                    <Heart className="h-4 w-4 mr-3" />
                    Favorite Stores
                  </Button>
                  <Button variant="ghost" size="sm" fullWidth className="justify-start">
                    <TrendingUp className="h-4 w-4 mr-3" />
                    Usage Analytics
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    fullWidth 
                    className="justify-start text-red-600 hover:bg-red-50"
                    onClick={handleLogout}
                  >
                    <LogOut className="h-4 w-4 mr-3" />
                    Logout
                  </Button>
                </div>
              </Card>
            </div>

            {/* Impact & Activity */}
            <div className="lg:col-span-2 space-y-6">
              {/* Environmental Impact */}
              <Card variant="elevated" padding="lg">
                <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                  <Award className="h-6 w-6 mr-3 text-green-500" />
                  Environmental Impact
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-lg">
                    <div className="text-3xl font-bold text-green-600 mb-2">{stats.co2Saved.toFixed(1)}kg</div>
                    <div className="text-sm text-green-700 font-medium">CO₂ Saved</div>
                    <div className="text-xs text-green-600 mt-1">Total Impact</div>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
                    <div className="text-3xl font-bold text-blue-600 mb-2">{stats.totalBags}</div>
                    <div className="text-sm text-blue-700 font-medium">Bags Rescued</div>
                    <div className="text-xs text-blue-600 mt-1">Total</div>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
                    <div className="text-3xl font-bold text-purple-600 mb-2">{formatCurrency(stats.moneySaved)}</div>
                    <div className="text-sm text-purple-700 font-medium">Money Saved</div>
                    <div className="text-xs text-purple-600 mt-1">Total</div>
                  </div>
                </div>
              </Card>

              {/* Recent Activity */}
              <Card variant="elevated" padding="lg">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">Recent Activity</h3>
                {reservations.length > 0 ? (
                  <div className="space-y-4">
                    {reservations.slice(0, 3).map((reservation) => (
                      <div key={reservation.id} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors border border-gray-200">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-start space-x-3 flex-1">
                            <Package className="h-5 w-5 text-primary-500 mt-0.5" />
                            <div className="flex-1">
                              <p className="font-medium text-gray-900">{reservation.bag?.title || 'Reservation'}</p>
                              <p className="text-sm text-gray-600">{reservation.restaurantName}</p>
                              {reservation.branchName && (
                                <p className="text-xs text-gray-500 mt-0.5">📍 {reservation.branchName}</p>
                              )}
                            </div>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
                            reservation.status === 'completed' ? 'bg-green-100 text-green-800' :
                            reservation.status === 'confirmed' ? 'bg-blue-100 text-blue-800' :
                            reservation.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {reservation.status.charAt(0).toUpperCase() + reservation.status.slice(1)}
                          </span>
                        </div>
                        
                        {/* Pickup Code for Confirmed Orders */}
                        {reservation.status === 'confirmed' && reservation.pickupCode && (
                          <div className="mt-3 p-4 bg-gradient-to-r from-primary-50 via-blue-50 to-primary-50 rounded-lg border-2 border-primary-200 shadow-sm">
                            <div className="flex items-center justify-between mb-2">
                              <p className="text-xs text-gray-700 font-semibold">Your Pickup Code</p>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleCopyCode(reservation.pickupCode);
                                }}
                                className="flex items-center gap-1 px-2 py-1 bg-white hover:bg-primary-50 text-primary-600 rounded text-xs font-medium transition-all border border-primary-200"
                              >
                                {copiedCode === reservation.pickupCode ? (
                                  <>
                                    <Check className="h-3 w-3" />
                                    Copied
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-3 w-3" />
                                    Copy
                                  </>
                                )}
                              </button>
                            </div>
                            <div className="flex items-center justify-between">
                              <p className="text-3xl font-extrabold text-primary-600 tracking-[0.25em] font-mono">
                                {reservation.pickupCode}
                              </p>
                              <div className="text-right">
                                <p className="text-xs text-gray-600 font-medium">Show at</p>
                                <p className="text-xs text-gray-600 font-medium">pickup</p>
                              </div>
                            </div>
                          </div>
                        )}
                        
                        {/* Pickup Time */}
                        {reservation.pickupTime && (
                          <div className="mt-2 text-xs text-gray-600 flex items-center">
                            <Calendar className="h-3 w-3 mr-1" />
                            Pickup: {reservation.pickupTime}
                          </div>
                        )}
                      </div>
                    ))}
                    <Button variant="outline" fullWidth onClick={() => navigate('/reservations')} className="mt-4">
                      View All Reservations
                    </Button>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500 mb-4">No reservations yet</p>
                    <Button variant="primary" onClick={() => navigate('/home')}>
                      Browse Available Bags
                    </Button>
                  </div>
                )}
              </Card>

              {/* Account Settings */}
              <Card variant="elevated" padding="lg">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">Account Settings</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <div className="font-medium text-gray-900">Email Notifications</div>
                      <div className="text-sm text-gray-600">Get notified about new deals and reservations</div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <div className="font-medium text-gray-900">SMS Notifications</div>
                      <div className="text-sm text-gray-600">Receive pickup reminders via text</div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                    </label>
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

export default Profile;

