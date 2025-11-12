import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plus,
  Package,
  DollarSign,
  TrendingUp,
  CheckCircle,
  XCircle,
  Clock,
  Users,
  Phone,
  Mail,
  Calendar,
  AlertCircle,
  BarChart3,
  RefreshCw,
  Search,
  Filter,
  Download,
  Bell,
  Settings,
  ChefHat,
  Store as StoreIcon,
  LogOut,
  User,
  MapPin,
  Building2,
} from 'lucide-react';
import { toast } from 'react-toastify';
import { motion, AnimatePresence } from 'framer-motion';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import Modal from '../components/Modal';
import Loading from '../components/Loading';
import { useAuth } from '../contexts/AuthContext';
import { Bag, CreateBagData, Reservation, BusinessStats } from '../types';
import { formatCurrency, formatTime, formatDate, formatDateTime } from '../utils/formatters';
import { 
  addBag, 
  subscribeToBags,
} from '../api/hotel';
import { 
  getRestaurant, 
  getRestaurantByOwner, 
  createItem, 
  getBranchesByOwner, 
  getItemsByRestaurant,
  getRestaurantReservations,
  updateReservationStatus,
  subscribeToRestaurantReservations
} from '../services/firestore';

interface OrderWithCustomer extends Reservation {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress?: string;
}

const BusinessDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [restaurant, setRestaurant] = useState<any>(null);
  const [branches, setBranches] = useState<any[]>([]);
  const [selectedBranchId, setSelectedBranchId] = useState<string>('');
  const [bags, setBags] = useState<Bag[]>([]);
  const [orders, setOrders] = useState<OrderWithCustomer[]>([]);
  const [stats, setStats] = useState<BusinessStats>({
    totalBags: 0,
    activeBags: 0,
    totalRevenue: 0,
    totalReservations: 0,
  });
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [activeSection, setActiveSection] = useState<'overview' | 'orders' | 'inventory' | 'branches' | 'analytics' | 'customers' | 'settings'>('overview');
  const [selectedOrder, setSelectedOrder] = useState<OrderWithCustomer | null>(null);
  const [orderFilter, setOrderFilter] = useState<'all' | 'pending' | 'confirmed' | 'completed'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [verificationCode, setVerificationCode] = useState('');
  const [verifyingOrder, setVerifyingOrder] = useState<OrderWithCustomer | null>(null);
  const [formData, setFormData] = useState<CreateBagData>({
    title: '',
    description: '',
    contents: [],
    price: 0,
    originalPrice: 0,
    availableQuantity: 1,
    pickupTimeStart: '',
    pickupTimeEnd: '',
  });

  useEffect(() => {
    if (!user?.id) return;

    const loadDashboardData = async () => {
      setIsLoading(true);
      try {
        console.log('🔄 Loading Dashboard data for user:', user.id);
        
        // Load all branches for this owner
        const branchesData = await getBranchesByOwner(user.id);
        console.log(`✅ Loaded ${branchesData.length} branches`);
        setBranches(branchesData);
        
        // Set first branch as default if available
        let currentRestaurant;
        if (branchesData.length > 0) {
          const defaultBranch = branchesData[0];
          setSelectedBranchId(defaultBranch.id);
          currentRestaurant = defaultBranch;
          setRestaurant(defaultBranch);
        } else {
          // Fallback: try to find by restaurantId or owner
          if (user.restaurantId) {
            currentRestaurant = await getRestaurant(user.restaurantId);
            setRestaurant(currentRestaurant);
          } else {
            currentRestaurant = await getRestaurantByOwner(user.id);
            setRestaurant(currentRestaurant);
          }
        }

        // Load items from Firebase for current branch
        const restaurantId = currentRestaurant?.id || user.restaurantId;
        console.log('🍽️ Loading items for restaurant:', restaurantId);
        console.log('Current restaurant:', currentRestaurant);
        console.log('User restaurantId:', user.restaurantId);
        const loadedItems = restaurantId ? await getItemsByRestaurant(restaurantId) : [];
        console.log(`✅ Loaded ${loadedItems.length} items from Firestore`);
        console.log('All loaded items:', loadedItems);
        if (loadedItems.length === 0) {
          console.warn('⚠️ No items found! Check if:');
          console.warn('1. Items exist in Firestore with restaurantId:', restaurantId);
          console.warn('2. Items have isActive: true');
          console.warn('3. Restaurant ID matches the items restaurantId field');
        }
        
        // Map items to Bag type
        const loadedBags: Bag[] = loadedItems.map((item: any) => ({
          id: item.id,
          storeId: item.restaurantId,
          storeName: item.restaurantName || currentRestaurant?.name || '',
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
        
        // Load reservations from Firebase for selected branch
        const currentBranchId = restaurantId || '';
        console.log('🔍 Loading reservations for restaurant ID:', currentBranchId);
        const loadedOrders = currentBranchId ? await getRestaurantReservations(currentBranchId) : [];
        console.log(`📋 Loaded ${loadedOrders.length} reservations from Firestore`);
        if (loadedOrders.length > 0) {
          console.log('Sample reservation:', loadedOrders[0]);
        } else {
          console.warn('⚠️ No reservations found for restaurant ID:', currentBranchId);
        }
        
        // Start with empty data - no mock data initialization
        // Business accounts should start fresh with zero items and zero orders
        console.log(`📦 Setting ${loadedBags.length} bags in state`);
        console.log('Sample bag:', loadedBags[0]);
        setBags(loadedBags);
        setOrders(loadedOrders as any);
        
        const totalRevenue = loadedOrders.reduce((sum: number, r: any) => sum + r.totalPrice, 0);
        
        setStats({
          totalBags: loadedBags.length,
          activeBags: loadedBags.filter((b: Bag) => b.availableQuantity > 0).length,
          totalRevenue,
          totalReservations: loadedOrders.length,
        });

        // Set up real-time listeners
        const unsubscribeBags = subscribeToBags(user.id, (updatedBags) => {
          setBags(updatedBags);
          setStats(prev => ({
            ...prev,
            totalBags: updatedBags.length,
            activeBags: updatedBags.filter((b: Bag) => b.availableQuantity > 0).length,
          }));
        });

        const unsubscribeOrders = currentBranchId ? subscribeToRestaurantReservations(currentBranchId, (updatedOrders: any) => {
          setOrders(updatedOrders);
          const revenue = updatedOrders.reduce((sum: number, r: any) => sum + r.totalPrice, 0);
          setStats(prev => ({
            ...prev,
            totalRevenue: revenue,
            totalReservations: updatedOrders.length,
          }));
        }) : () => {};

        // Cleanup listeners on unmount
        return () => {
          unsubscribeBags();
          unsubscribeOrders();
        };
      } catch (error) {
        console.error('❌ Error loading dashboard data:', error);
        console.error('Error details:', error instanceof Error ? error.message : error);
        toast.error('Failed to load dashboard data');
      } finally {
        console.log('✅ Dashboard loading complete');
        setIsLoading(false);
      }
    };

    loadDashboardData();
  }, [user]);

  const handleAcceptOrder = async (orderId: string | undefined) => {
    if (!user?.id || !orderId) {
      console.error('❌ Cannot accept order: missing user ID or order ID');
      toast.error('Invalid order ID');
      return;
    }
    
    try {
      console.log('🔄 Accepting order:', orderId);
      await updateReservationStatus(orderId, 'confirmed');
      console.log('✅ Order status updated to confirmed');
      toast.success('Order confirmed successfully!');
      setSelectedOrder(null);
    } catch (error) {
      console.error('❌ Error accepting order:', error);
      toast.error('Failed to confirm order');
    }
  };

  const handleRejectOrder = async (orderId: string | undefined) => {
    if (!user?.id || !orderId) {
      console.error('❌ Cannot reject order: missing user ID or order ID');
      toast.error('Invalid order ID');
      return;
    }
    
    try {
      console.log('🔄 Rejecting order:', orderId);
      await updateReservationStatus(orderId, 'cancelled');
      console.log('✅ Order status updated to cancelled');
      toast.info('Order cancelled');
      setSelectedOrder(null);
    } catch (error) {
      console.error('❌ Error rejecting order:', error);
      toast.error('Failed to cancel order');
    }
  };

  const handleVerifyCode = (order: OrderWithCustomer) => {
    setVerifyingOrder(order);
    setShowVerifyModal(true);
    setVerificationCode('');
  };

  const handleConfirmVerification = async () => {
    if (!verifyingOrder) return;
    
    if (verificationCode.toUpperCase() === verifyingOrder.pickupCode) {
      try {
        await updateReservationStatus(verifyingOrder.id!, 'completed');
        toast.success('Order completed successfully!');
        setShowVerifyModal(false);
        setVerifyingOrder(null);
        setVerificationCode('');
      } catch (error) {
        console.error('Error completing order:', error);
        toast.error('Failed to complete order');
      }
    } else {
      toast.error('Invalid verification code');
    }
  };

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const handleBranchChange = async (branchId: string) => {
    setIsLoading(true);
    try {
      const selectedBranch = branches.find(b => b.id === branchId);
      if (selectedBranch) {
        setSelectedBranchId(branchId);
        setRestaurant(selectedBranch);
        
        // Reload data for the selected branch
        const loadedItems = await getItemsByRestaurant(branchId);
        const loadedBags: Bag[] = loadedItems.map((item: any) => ({
          id: item.id,
          storeId: item.restaurantId,
          storeName: item.restaurantName || selectedBranch.name,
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
        const loadedOrders = selectedBranch.id ? await getRestaurantReservations(selectedBranch.id) : [];
        
        setBags(loadedBags);
        setOrders(loadedOrders as any);
        
        const totalRevenue = loadedOrders.reduce((sum: number, r: any) => sum + r.totalPrice, 0);
        setStats({
          totalBags: loadedBags.length,
          activeBags: loadedBags.filter((b: Bag) => b.availableQuantity > 0).length,
          totalRevenue,
          totalReservations: loadedOrders.length,
        });
        
        toast.success(`Switched to ${selectedBranch.name}`);
      }
    } catch (error) {
      console.error('Error switching branch:', error);
      toast.error('Failed to switch branch');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateBag = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.id || !restaurant?.id) {
      toast.error('Restaurant information not available');
      return;
    }
    
    setIsCreating(true);

    try {
      console.log('Creating item for restaurant:', restaurant.id);
      
      // Save to Firestore items collection
      const itemData = {
        restaurantId: restaurant.id,
        restaurantName: restaurant.name,
        title: formData.title,
        description: formData.description,
        contents: formData.contents,
        price: formData.price,
        originalPrice: formData.originalPrice,
        availableQuantity: formData.availableQuantity,
        pickupTimeStart: formData.pickupTimeStart,
        pickupTimeEnd: formData.pickupTimeEnd,
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80',
        category: 'Food',
      };

      await createItem(itemData);
      
      // Also save to hotel API for backward compatibility
      const bagData: Omit<Bag, 'id'> = {
        storeId: restaurant.id,
        storeName: restaurant.name,
        ...formData,
        contents: formData.contents,
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80',
        createdAt: new Date().toISOString(),
      };
      await addBag(user.id, bagData);

      toast.success('Menu item created successfully!');
      setShowCreateModal(false);
      resetForm();
    } catch (error: any) {
      console.error('Error creating item:', error);
      toast.error(`Failed to create menu item: ${error.message || 'Unknown error'}`);
    } finally {
      setIsCreating(false);
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      contents: [],
      price: 0,
      originalPrice: 0,
      availableQuantity: 1,
      pickupTimeStart: '',
      pickupTimeEnd: '',
    });
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'price' || name === 'originalPrice' || name === 'availableQuantity'
        ? parseFloat(value) || 0
        : value,
    }));
  };

  const filteredOrders = orders.filter(order => {
    const matchesFilter = orderFilter === 'all' || order.status === orderFilter;
    const matchesSearch = searchQuery === '' || 
      order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.pickupCode.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusBadge = (status: string) => {
    const styles = {
      pending: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      confirmed: 'bg-blue-100 text-blue-800 border-blue-300',
      completed: 'bg-green-100 text-green-800 border-green-300',
      cancelled: 'bg-red-100 text-red-800 border-red-300',
    };
    return styles[status as keyof typeof styles] || styles.pending;
  };

  if (isLoading) {
    return <Loading fullScreen text="Loading management system..." />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100">
      {/* Professional Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white shadow-2xl">
      <div className="container-custom py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
                <ChefHat className="h-8 w-8 text-white" />
              </div>
          <div>
                <h1 className="text-3xl font-bold mb-1">Hotel Management System</h1>
                <p className="text-slate-300 flex items-center gap-2">
                  <StoreIcon className="h-4 w-4" />
                  {restaurant?.name || 'Your Restaurant'} • Dashboard
                </p>
          </div>
            </div>
            <div className="flex items-center space-x-4">
              <button className="relative p-3 hover:bg-slate-700 rounded-xl transition-colors">
                <Bell className="h-6 w-6" />
                <span className="absolute top-2 right-2 w-3 h-3 bg-red-500 rounded-full border-2 border-slate-900"></span>
              </button>
            </div>
          </div>
        </div>
        </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-30">
        <div className="container-custom">
          <div className="flex justify-between py-2">
            {[
              { id: 'overview', label: 'Dashboard', icon: BarChart3 },
              { id: 'orders', label: 'Orders', icon: Clock },
              { id: 'inventory', label: 'Menu Items', icon: Package },
              { id: 'branches', label: 'Branches', icon: Building2 },
              { id: 'customers', label: 'Customers', icon: Users },
              { id: 'analytics', label: 'Reports', icon: TrendingUp },
              { id: 'settings', label: 'Settings', icon: Settings },
            ].map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id as any)}
                className={`flex items-center justify-center space-x-2 px-4 py-3 rounded-xl font-medium transition-all duration-300 flex-1 mx-1 ${
                  activeSection === section.id
                    ? 'bg-gradient-to-r from-slate-800 to-slate-900 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <section.icon className="h-5 w-5" />
                <span>{section.label}</span>
                {section.id === 'orders' && orders.filter(o => o.status === 'pending').length > 0 && (
                  <span className="ml-2 px-2 py-0.5 bg-red-500 text-white text-xs rounded-full">
                    {orders.filter(o => o.status === 'pending').length}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container-custom py-8">
        {/* Overview Section */}
        {activeSection === 'overview' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card variant="elevated" padding="lg" className="bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200 hover:shadow-2xl transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                    <p className="text-sm font-semibold text-blue-700 mb-2">Total Orders</p>
                    <p className="text-4xl font-bold text-blue-900">{stats.totalReservations}</p>
                    <p className="text-xs text-blue-600 mt-2">+12% from last week</p>
              </div>
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <Clock className="h-8 w-8 text-white" />
              </div>
            </div>
          </Card>

              <Card variant="elevated" padding="lg" className="bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-200 hover:shadow-2xl transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                    <p className="text-sm font-semibold text-green-700 mb-2">Active Items</p>
                    <p className="text-4xl font-bold text-green-900">{stats.activeBags}</p>
                    <p className="text-xs text-green-600 mt-2">{stats.totalBags} total items</p>
              </div>
                  <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <Package className="h-8 w-8 text-white" />
              </div>
            </div>
          </Card>

              <Card variant="elevated" padding="lg" className="bg-gradient-to-br from-purple-50 to-purple-100 border-2 border-purple-200 hover:shadow-2xl transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                    <p className="text-sm font-semibold text-purple-700 mb-2">Total Revenue</p>
                    <p className="text-4xl font-bold text-purple-900">{formatCurrency(stats.totalRevenue)}</p>
                    <p className="text-xs text-purple-600 mt-2">+18% from last month</p>
              </div>
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <DollarSign className="h-8 w-8 text-white" />
              </div>
            </div>
          </Card>

              <Card variant="elevated" padding="lg" className="bg-gradient-to-br from-orange-50 to-orange-100 border-2 border-orange-200 hover:shadow-2xl transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                    <p className="text-sm font-semibold text-orange-700 mb-2">Pending Orders</p>
                    <p className="text-4xl font-bold text-orange-900">
                      {orders.filter(o => o.status === 'pending').length}
                    </p>
                    <p className="text-xs text-orange-600 mt-2">Needs attention</p>
              </div>
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <AlertCircle className="h-8 w-8 text-white" />
              </div>
            </div>
          </Card>
        </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card variant="elevated" padding="lg" className="hover:shadow-xl transition-shadow">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h3>
                <div className="grid grid-cols-2 gap-4">
                  <Button 
                    variant="primary" 
                    onClick={() => setShowCreateModal(true)}
                    className="bg-gradient-to-r from-slate-700 to-slate-900 hover:from-slate-800 hover:to-black"
                  >
                    <Plus className="h-5 w-5 mr-2" />
                    New Item
                  </Button>
                  <Button variant="outline" onClick={() => setActiveSection('orders')}>
                    <Clock className="h-5 w-5 mr-2" />
                    View Orders
                  </Button>
                  <Button variant="outline">
                    <Download className="h-5 w-5 mr-2" />
                    Export Data
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => window.location.reload()}
                  >
                    <RefreshCw className="h-5 w-5 mr-2" />
                    Refresh
                  </Button>
                </div>
                
                {/* Empty State Message */}
                {bags.length === 0 && orders.length === 0 && (
                  <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm text-blue-800">
                      <strong>Welcome!</strong> Your dashboard is empty. Start by creating your first menu item above.
                    </p>
                  </div>
                )}
              </Card>

              <Card variant="elevated" padding="lg" className="hover:shadow-xl transition-shadow">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Recent Activity</h3>
                <div className="space-y-3">
                  {orders.slice(0, 4).map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{order.customerName}</p>
                          <p className="text-xs text-gray-500">{formatDateTime(order.reservedAt)}</p>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusBadge(order.status)}`}>
                        {order.status}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </motion.div>
        )}

        {/* Orders Section */}
        {activeSection === 'orders' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* Filters */}
            <Card variant="elevated" padding="md" className="mb-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex items-center space-x-3">
                  <Search className="h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by customer name or order code..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 bg-transparent border-none focus:outline-none text-gray-900 placeholder-gray-400"
                  />
        </div>
                <div className="flex items-center space-x-3">
                  <Filter className="h-5 w-5 text-gray-400" />
                  <select
                    value={orderFilter}
                    onChange={(e) => setOrderFilter(e.target.value as any)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 bg-white"
                  >
                    <option value="all">All Orders</option>
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
              </div>
            </Card>

            {/* Orders List */}
          <div className="space-y-4">
              <AnimatePresence>
                {filteredOrders.map((order) => (
                  <motion.div
                    key={order.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card 
                      variant="elevated" 
                      padding="lg" 
                      className="hover:shadow-2xl transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-slate-200"
                      onClick={() => setSelectedOrder(order)}
                    >
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                        {/* Order Info */}
                        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6">
                          <div>
                            <p className="text-xs text-gray-500 mb-1 font-semibold uppercase">Customer</p>
                            <p className="text-lg font-bold text-gray-900">{order.customerName}</p>
                            <div className="flex items-center text-sm text-gray-600 mt-1">
                              <Phone className="h-3 w-3 mr-1" />
                              {order.customerPhone}
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                              <Mail className="h-3 w-3 mr-1" />
                              {order.customerEmail}
                            </div>
                          </div>

                          <div>
                            <p className="text-xs text-gray-500 mb-1 font-semibold uppercase">Order Details</p>
                            <p className="text-lg font-bold text-slate-900">{order.bag?.title}</p>
                            <p className="text-sm text-gray-600">Quantity: {order.quantity}</p>
                            <p className="text-lg font-bold text-green-600 mt-1">{formatCurrency(order.totalPrice)}</p>
                          </div>

                          <div>
                            <p className="text-xs text-gray-500 mb-1 font-semibold uppercase">Pickup Info</p>
                            <div className="flex items-center text-sm text-gray-900 font-medium mb-1">
                              <Clock className="h-4 w-4 mr-2 text-blue-500" />
                              {order.bag && formatTime(order.bag.pickupTimeStart)}
                            </div>
                            <div className="flex items-center text-sm text-gray-600 mb-2">
                              <Calendar className="h-4 w-4 mr-2" />
                              {formatDate(order.reservedAt)}
                            </div>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-col space-y-3 lg:w-48">
                          <span className={`px-4 py-2 rounded-xl text-sm font-bold text-center border-2 ${getStatusBadge(order.status)}`}>
                            {order.status.toUpperCase()}
                          </span>
                          {order.status === 'pending' && (
                            <>
                              <Button
                                variant="primary"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleAcceptOrder(order.id);
                                }}
                                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
                              >
                                <CheckCircle className="h-4 w-4 mr-2" />
                                Accept
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleRejectOrder(order.id);
                                }}
                                className="border-red-300 text-red-600 hover:bg-red-50"
                              >
                                <XCircle className="h-4 w-4 mr-2" />
                                Reject
                              </Button>
                            </>
                          )}
                          {order.status === 'confirmed' && (
                            <Button
                              variant="primary"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleVerifyCode(order);
                              }}
                              className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
                            >
                              <CheckCircle className="h-4 w-4 mr-2" />
                              Verify Code
                            </Button>
                          )}
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>

              {filteredOrders.length === 0 && (
                <Card variant="outlined" padding="lg">
                  <div className="text-center py-16">
                    <Clock className="h-20 w-20 text-gray-300 mx-auto mb-6" />
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">No orders found</h3>
                    <p className="text-gray-600">
                      {searchQuery ? 'Try adjusting your search criteria' : 'Orders will appear here when customers make reservations'}
                    </p>
                  </div>
                </Card>
              )}
            </div>
          </motion.div>
        )}

        {/* Inventory Section */}
        {activeSection === 'inventory' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Inventory Management</h2>
              <Button 
                variant="primary" 
                onClick={() => setShowCreateModal(true)}
                className="bg-gradient-to-r from-slate-700 to-slate-900"
              >
                <Plus className="h-5 w-5 mr-2" />
                Add New Item
              </Button>
            </div>

            {bags.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {bags.map((bag) => (
                  <Card key={bag.id} variant="elevated" padding="lg" className="hover:shadow-xl transition-all duration-300">
                    <div className="flex gap-4">
                      <img
                        src={bag.image}
                        alt={bag.title}
                        className="w-32 h-32 object-cover rounded-xl shadow-md"
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="text-lg font-bold text-gray-900">{bag.title}</h3>
                            <p className="text-sm text-gray-600">{bag.description}</p>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                            bag.availableQuantity > 5 ? 'bg-green-100 text-green-800' : 
                            bag.availableQuantity > 0 ? 'bg-yellow-100 text-yellow-800' : 
                            'bg-red-100 text-red-800'
                          }`}>
                            {bag.availableQuantity} left
                          </span>
                        </div>

                        <div className="grid grid-cols-3 gap-3 mb-3">
                          <div>
                            <p className="text-xs text-gray-500">Price</p>
                            <p className="text-lg font-bold text-green-600">{formatCurrency(bag.price)}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Original</p>
                            <p className="text-sm text-gray-400 line-through">{formatCurrency(bag.originalPrice)}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Discount</p>
                            <p className="text-sm font-bold text-red-600">
                              {Math.round((1 - bag.price / bag.originalPrice) * 100)}% OFF
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {bag.contents.slice(0, 3).map((item, index) => (
                            <span
                              key={`${bag.id}-content-${index}`}
                              className="px-2 py-1 bg-slate-100 text-slate-700 rounded-lg text-xs font-medium"
                            >
                              {item}
                            </span>
                          ))}
                          {bag.contents.length > 3 && (
                            <span className="px-2 py-1 bg-slate-100 text-slate-700 rounded-lg text-xs font-medium">
                              +{bag.contents.length - 3} more
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <Card variant="elevated" padding="xl" className="text-center">
                <div className="flex flex-col items-center justify-center py-12">
                  <Package className="h-16 w-16 text-gray-300 mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">No Menu Items Yet</h3>
                  <p className="text-gray-600 mb-6">
                    Start adding menu items to your inventory
                  </p>
                  <Button 
                    variant="primary" 
                    onClick={() => setShowCreateModal(true)}
                    className="bg-gradient-to-r from-slate-700 to-slate-900"
                  >
                    <Plus className="h-5 w-5 mr-2" />
                    Add Your First Item
                  </Button>
                </div>
              </Card>
            )}
          </motion.div>
        )}

        {/* Customers Section */}
        {activeSection === 'customers' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Customer Management</h2>
              <p className="text-gray-600">View and manage your customer database</p>
            </div>

            {/* Customer Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <Card variant="elevated" padding="lg" className="bg-gradient-to-br from-blue-50 to-blue-100">
                <p className="text-sm font-semibold text-blue-700 mb-2">Total Customers</p>
                <p className="text-3xl font-bold text-blue-900">
                  {Array.from(new Set(orders.map(o => o.customerEmail))).length}
                </p>
              </Card>
              <Card variant="elevated" padding="lg" className="bg-gradient-to-br from-green-50 to-green-100">
                <p className="text-sm font-semibold text-green-700 mb-2">Active This Month</p>
                <p className="text-3xl font-bold text-green-900">
                  {Array.from(new Set(orders.filter(o => o.status !== 'cancelled').map(o => o.customerEmail))).length}
                </p>
              </Card>
              <Card variant="elevated" padding="lg" className="bg-gradient-to-br from-purple-50 to-purple-100">
                <p className="text-sm font-semibold text-purple-700 mb-2">Avg. Order Value</p>
                <p className="text-3xl font-bold text-purple-900">
                  {formatCurrency(stats.totalRevenue / stats.totalReservations || 0)}
                </p>
              </Card>
              <Card variant="elevated" padding="lg" className="bg-gradient-to-br from-orange-50 to-orange-100">
                <p className="text-sm font-semibold text-orange-700 mb-2">Repeat Customers</p>
                <p className="text-3xl font-bold text-orange-900">68%</p>
              </Card>
            </div>

            {/* Customer List */}
            <Card variant="elevated" padding="lg">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Customer Directory</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Customer</th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Contact</th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Orders</th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Total Spent</th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Status</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {Array.from(new Set(orders.map(o => o.customerEmail))).map((email) => {
                      const customerOrders = orders.filter(o => o.customerEmail === email);
                      const totalSpent = customerOrders.reduce((sum, o) => sum + o.totalPrice, 0);
                      const customer = customerOrders[0];
                      
                      return (
                        <tr key={email} className="hover:bg-slate-50 transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-white font-bold mr-3">
                                {customer.customerName.charAt(0)}
                              </div>
                              <div>
                                <div className="text-sm font-bold text-gray-900">{customer.customerName}</div>
                                <div className="text-xs text-gray-500">{customer.customerAddress}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{email}</div>
                            <div className="text-xs text-gray-500">{customer.customerPhone}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-bold text-gray-900">{customerOrders.length}</div>
                            <div className="text-xs text-gray-500">orders</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-bold text-green-600">{formatCurrency(totalSpent)}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full bg-green-100 text-green-800">
                              Active
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                </div>
              </Card>
          </motion.div>
        )}

        {/* Branches Section */}
        {activeSection === 'branches' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Branch Management</h2>
              <p className="text-gray-600">View and manage all your restaurant branches</p>
            </div>

            {branches.length === 0 ? (
              <Card variant="elevated" padding="lg" className="text-center">
                <Building2 className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">No Branches Found</h3>
                <p className="text-gray-600 mb-6">
                  You don't have any branches set up yet. Contact support to add branches to your account.
                </p>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {branches.map((branch) => (
                  <Card
                    key={branch.id}
                    variant="elevated"
                    padding="lg"
                    className={`cursor-pointer transition-all hover:shadow-xl ${
                      selectedBranchId === branch.id
                        ? 'ring-2 ring-primary-500 bg-primary-50'
                        : 'hover:bg-gray-50'
                    }`}
                    onClick={() => handleBranchChange(branch.id)}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                          selectedBranchId === branch.id
                            ? 'bg-primary-600'
                            : 'bg-gradient-to-br from-slate-600 to-slate-800'
                        }`}>
                          <Building2 className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900 text-lg">{branch.name}</h3>
                          {selectedBranchId === branch.id && (
                            <span className="text-xs font-semibold text-primary-600">Active Branch</span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-start space-x-2">
                        <MapPin className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-gray-600">{branch.address}</p>
                      </div>

                      {branch.phone && (
                        <div className="flex items-center space-x-2">
                          <Phone className="h-4 w-4 text-gray-400" />
                          <p className="text-sm text-gray-600">{branch.phone}</p>
                        </div>
                      )}

                      {branch.email && (
                        <div className="flex items-center space-x-2">
                          <Mail className="h-4 w-4 text-gray-400" />
                          <p className="text-sm text-gray-600">{branch.email}</p>
                        </div>
                      )}

                      {branch.cuisine && branch.cuisine.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-3">
                          {branch.cuisine.slice(0, 3).map((cuisine: string, index: number) => (
                            <span
                              key={index}
                              className="px-2 py-1 bg-slate-100 text-slate-700 text-xs font-medium rounded-full"
                            >
                              {cuisine}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <Button
                        variant={selectedBranchId === branch.id ? 'primary' : 'outline'}
                        size="sm"
                        fullWidth
                        onClick={(e) => {
                          e.stopPropagation();
                          handleBranchChange(branch.id);
                        }}
                      >
                        {selectedBranchId === branch.id ? 'Current Branch' : 'Switch to Branch'}
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {/* Settings Section */}
        {activeSection === 'settings' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Hotel Settings</h2>
              <p className="text-gray-600">Configure your hotel profile and preferences</p>
          </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Hotel Profile */}
              <div className="lg:col-span-2 space-y-6">
                <Card variant="elevated" padding="lg">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Hotel Profile</h3>
          <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Hotel Name</label>
                      <input
                        type="text"
                        defaultValue={restaurant?.name || 'Your Restaurant'}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-slate-500 focus:border-slate-500"
                      />
                    </div>
                        <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                      <input
                        type="email"
                        defaultValue={user?.email}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-slate-500 focus:border-slate-500"
                      />
                        </div>
                        <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                      <input
                        type="tel"
                        defaultValue={restaurant?.phone || 'Not provided'}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-slate-500 focus:border-slate-500"
                      />
                        </div>
                        <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Address</label>
                      <textarea
                        rows={3}
                        defaultValue={restaurant?.address || 'Not provided'}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-slate-500 focus:border-slate-500"
                      />
                        </div>
                        <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                      <textarea
                        rows={4}
                        defaultValue={restaurant?.description || 'No description available'}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-slate-500 focus:border-slate-500"
                      />
                        </div>
                    <Button variant="primary" className="bg-gradient-to-r from-slate-700 to-slate-900">
                      Save Changes
                    </Button>
                  </div>
                </Card>

                <Card variant="elevated" padding="lg">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Operating Hours</h3>
                  <div className="space-y-3">
                    {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => (
                      <div key={day} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                        <span className="font-semibold text-gray-900 w-32">{day}</span>
                        <div className="flex items-center space-x-3">
                          <input
                            type="time"
                            defaultValue="09:00"
                            className="px-3 py-2 border border-gray-300 rounded-lg"
                          />
                          <span className="text-gray-500">to</span>
                          <input
                            type="time"
                            defaultValue="22:00"
                            className="px-3 py-2 border border-gray-300 rounded-lg"
                          />
                          <label className="flex items-center">
                            <input type="checkbox" defaultChecked className="mr-2" />
                            <span className="text-sm text-gray-600">Open</span>
                          </label>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              {/* Quick Settings */}
              <div className="space-y-6">
                <Card variant="elevated" padding="lg">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Notifications</h3>
                  <div className="space-y-4">
                    {[
                      { label: 'New Orders', desc: 'Get notified of new orders' },
                      { label: 'Low Stock', desc: 'Alert when items run low' },
                      { label: 'Customer Reviews', desc: 'New customer feedback' },
                      { label: 'Daily Summary', desc: 'End of day reports' },
                    ].map((setting) => (
                      <div key={setting.label} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                        <div>
                          <p className="font-semibold text-gray-900 text-sm">{setting.label}</p>
                          <p className="text-xs text-gray-600">{setting.desc}</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" className="sr-only peer" defaultChecked />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-slate-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-slate-800"></div>
                        </label>
                      </div>
                    ))}
                    </div>
                </Card>

                <Card variant="elevated" padding="lg">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Account</h3>
                  <div className="space-y-3">
                    <Button variant="outline" fullWidth className="justify-start">
                      <User className="h-4 w-4 mr-2" />
                      Change Password
                    </Button>
                    <Button variant="outline" fullWidth className="justify-start">
                      <Download className="h-4 w-4 mr-2" />
                      Export Data
                    </Button>
                    <Button 
                      variant="outline" 
                      fullWidth 
                      className="justify-start text-red-600 border-red-300 hover:bg-red-50"
                      onClick={handleLogout}
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </Button>
                  </div>
                </Card>

                <Card variant="elevated" padding="lg" className="bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200">
                  <h3 className="text-lg font-bold text-amber-900 mb-3">Need Help?</h3>
                  <p className="text-sm text-amber-800 mb-4">
                    Our support team is here 24/7 to assist you
                  </p>
                  <Button variant="outline" fullWidth className="border-amber-400 text-amber-900 hover:bg-amber-100">
                    Contact Support
                  </Button>
                </Card>
              </div>
            </div>
          </motion.div>
        )}

        {/* Analytics Section */}
        {activeSection === 'analytics' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Card variant="elevated" padding="lg" className="text-center">
              <BarChart3 className="h-24 w-24 text-gray-300 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Analytics Dashboard</h3>
              <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                Advanced analytics and reporting features will be available here. Track your performance, 
                revenue trends, customer insights, and more.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl">
                  <p className="text-sm font-semibold text-blue-700 mb-2">Avg. Order Value</p>
                  <p className="text-3xl font-bold text-blue-900">
                    {formatCurrency(stats.totalRevenue / stats.totalReservations || 0)}
                  </p>
                </div>
                <div className="p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-2xl">
                  <p className="text-sm font-semibold text-green-700 mb-2">Completion Rate</p>
                  <p className="text-3xl font-bold text-green-900">
                    {Math.round((orders.filter(o => o.status === 'completed').length / orders.length) * 100)}%
                  </p>
                </div>
                <div className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl">
                  <p className="text-sm font-semibold text-purple-700 mb-2">Customer Satisfaction</p>
                  <p className="text-3xl font-bold text-purple-900">4.8/5.0</p>
                </div>
                </div>
              </Card>
          </motion.div>
        )}
      </div>

      {/* Order Details Modal */}
      <Modal
        isOpen={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
        title="Order Details"
        size="lg"
      >
        {selectedOrder && (
          <div className="space-y-6">
            {/* Customer Information */}
            <div className="p-6 bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl">
              <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                <Users className="h-5 w-5 mr-2 text-slate-600" />
                Customer Information
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500 mb-1 font-semibold uppercase">Full Name</p>
                  <p className="text-base font-semibold text-gray-900">{selectedOrder.customerName}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1 font-semibold uppercase">Email</p>
                  <p className="text-base text-gray-900">{selectedOrder.customerEmail}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1 font-semibold uppercase">Phone</p>
                  <p className="text-base text-gray-900">{selectedOrder.customerPhone}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1 font-semibold uppercase">Address</p>
                  <p className="text-base text-gray-900">{selectedOrder.customerAddress}</p>
                </div>
              </div>
            </div>

            {/* Order Information */}
            <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl">
              <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                <Package className="h-5 w-5 mr-2 text-blue-600" />
                Order Information
              </h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Item:</span>
                  <span className="font-semibold text-gray-900">{selectedOrder.bag?.title}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Quantity:</span>
                  <span className="font-semibold text-gray-900">{selectedOrder.quantity}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Amount:</span>
                  <span className="font-bold text-green-600 text-lg">{formatCurrency(selectedOrder.totalPrice)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Pickup Time:</span>
                  <span className="font-semibold text-gray-900">
                    {selectedOrder.bag && formatTime(selectedOrder.bag.pickupTimeStart)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span className={`px-3 py-1 rounded-full text-sm font-bold ${getStatusBadge(selectedOrder.status)}`}>
                    {selectedOrder.status.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>

            {/* Actions */}
            {selectedOrder.status === 'pending' && (
              <div className="flex space-x-3">
                <Button
                  variant="primary"
                  fullWidth
                  onClick={() => handleAcceptOrder(selectedOrder.id)}
                  className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
                >
                  <CheckCircle className="h-5 w-5 mr-2" />
                  Accept Order
                </Button>
                <Button
                  variant="outline"
                  fullWidth
                  onClick={() => handleRejectOrder(selectedOrder.id)}
                  className="border-red-300 text-red-600 hover:bg-red-50"
                >
                  <XCircle className="h-5 w-5 mr-2" />
                  Reject Order
                </Button>
          </div>
        )}
      </div>
        )}
      </Modal>

      {/* Create Item Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => {
          setShowCreateModal(false);
          resetForm();
        }}
        title="Create New Menu Item"
        size="lg"
      >
        <form onSubmit={handleCreateBag} className="space-y-5">
          <Input
            label="Item Title"
            name="title"
            value={formData.title}
            onChange={handleFormChange}
            placeholder="e.g., Fresh Bakery Selection"
            required
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleFormChange}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-slate-500"
              placeholder="Describe what's included..."
              required
            />
          </div>

          <Input
            label="Contents (comma-separated)"
            name="contents"
            value={formData.contents.join(', ')}
            onChange={(e) =>
              setFormData({
                ...formData,
                contents: e.target.value.split(',').map((item) => item.trim()),
              })
            }
            placeholder="e.g., Bread, Pastries, Cookies"
            required
          />

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Original Price"
              name="originalPrice"
              type="number"
              step="0.01"
              value={formData.originalPrice}
              onChange={handleFormChange}
              placeholder="0.00"
              required
            />

            <Input
              label="Sale Price"
              name="price"
              type="number"
              step="0.01"
              value={formData.price}
              onChange={handleFormChange}
              placeholder="0.00"
              required
            />
          </div>

          <Input
            label="Available Quantity"
            name="availableQuantity"
            type="number"
            min="1"
            value={formData.availableQuantity}
            onChange={handleFormChange}
            required
          />

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Pickup Start Time"
              name="pickupTimeStart"
              type="datetime-local"
              value={formData.pickupTimeStart}
              onChange={handleFormChange}
              required
            />

            <Input
              label="Pickup End Time"
              name="pickupTimeEnd"
              type="datetime-local"
              value={formData.pickupTimeEnd}
              onChange={handleFormChange}
              required
            />
          </div>

          <div className="flex space-x-3 pt-4">
            <Button
              type="button"
              variant="outline"
              fullWidth
              onClick={() => {
                setShowCreateModal(false);
                resetForm();
              }}
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              variant="primary" 
              fullWidth 
              isLoading={isCreating}
              className="bg-gradient-to-r from-slate-700 to-slate-900"
            >
              Create Item
            </Button>
          </div>
        </form>
      </Modal>

      {/* Code Verification Modal */}
      <Modal
        isOpen={showVerifyModal}
        onClose={() => {
          setShowVerifyModal(false);
          setVerifyingOrder(null);
          setVerificationCode('');
        }}
        title="Verify Pickup Code"
      >
        <div className="space-y-6">
          {verifyingOrder && (
            <>
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-2">Customer: <span className="font-bold text-gray-900">{verifyingOrder.customerName}</span></p>
                <p className="text-sm text-gray-600 mb-2">Order: <span className="font-bold text-gray-900">{verifyingOrder.bag?.title}</span></p>
                <p className="text-sm text-gray-600">Total: <span className="font-bold text-green-600">{formatCurrency(verifyingOrder.totalPrice)}</span></p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Enter 6-Digit Pickup Code
                </label>
                <Input
                  type="text"
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value.toUpperCase())}
                  placeholder="Enter code..."
                  className="text-center text-2xl font-bold tracking-widest uppercase"
                  maxLength={6}
                  autoFocus
                />
                <p className="text-xs text-gray-500 mt-2 text-center">
                  Ask the customer for their 6-digit pickup code
                </p>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  fullWidth
                  onClick={() => {
                    setShowVerifyModal(false);
                    setVerifyingOrder(null);
                    setVerificationCode('');
                  }}
                >
                  Cancel
                </Button>
                <Button
                  variant="primary"
                  fullWidth
                  onClick={handleConfirmVerification}
                  disabled={verificationCode.length !== 6}
                  className="bg-gradient-to-r from-green-500 to-green-600"
                >
                  <CheckCircle className="h-5 w-5 mr-2" />
                  Verify & Complete
                </Button>
              </div>
            </>
          )}
        </div>
      </Modal>
    </div>
  );
};

export default BusinessDashboard;
