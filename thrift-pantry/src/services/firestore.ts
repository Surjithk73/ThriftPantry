import { 
  collection, 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc,
  query, 
  where, 
  getDocs,
  onSnapshot,
  Timestamp,
  addDoc,
  orderBy,
  limit
} from 'firebase/firestore';
import { db } from '../config/firebase';

// User operations
export const createUser = async (userId: string, userData: any) => {
  await setDoc(doc(db, 'users', userId), {
    ...userData,
    createdAt: Timestamp.now()
  });
};

export const getUser = async (userId: string): Promise<any> => {
  const userDoc = await getDoc(doc(db, 'users', userId));
  if (!userDoc.exists()) return null;
  return { id: userDoc.id, ...userDoc.data() };
};

export const updateUser = async (userId: string, data: any) => {
  await updateDoc(doc(db, 'users', userId), data);
};

// Customer operations (separate from users)
export const createCustomer = async (customerId: string, customerData: any) => {
  await setDoc(doc(db, 'customers', customerId), {
    ...customerData,
    createdAt: Timestamp.now()
  });
};

export const getCustomer = async (customerId: string): Promise<any> => {
  const customerDoc = await getDoc(doc(db, 'customers', customerId));
  if (!customerDoc.exists()) return null;
  return { id: customerDoc.id, ...customerDoc.data() };
};

// Restaurant operations
export const createRestaurant = async (restaurantData: any) => {
  const restaurantRef = await addDoc(collection(db, 'restaurants'), {
    ...restaurantData,
    isActive: true,
    rating: 4.5,
    totalReviews: 0,
    createdAt: Timestamp.now()
  });
  return restaurantRef.id;
};

export const getRestaurant = async (restaurantId: string): Promise<any> => {
  const restaurantDoc = await getDoc(doc(db, 'restaurants', restaurantId));
  if (!restaurantDoc.exists()) return null;
  return { id: restaurantDoc.id, ...restaurantDoc.data() };
};

export const getRestaurantByOwner = async (ownerId: string): Promise<any> => {
  const q = query(collection(db, 'restaurants'), where('ownerId', '==', ownerId));
  const querySnapshot = await getDocs(q);
  if (querySnapshot.empty) return null;
  const docData = querySnapshot.docs[0];
  return { id: docData.id, ...docData.data() };
};

export const getAllRestaurants = async () => {
  const q = query(collection(db, 'restaurants'), where('isActive', '==', true));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const updateRestaurant = async (restaurantId: string, data: any) => {
  await updateDoc(doc(db, 'restaurants', restaurantId), data);
};

// Item operations
export const createItem = async (itemData: any) => {
  const itemRef = await addDoc(collection(db, 'items'), {
    ...itemData,
    isActive: true,
    createdAt: Timestamp.now()
  });
  return itemRef.id;
};

export const getItem = async (itemId: string) => {
  const itemDoc = await getDoc(doc(db, 'items', itemId));
  return itemDoc.exists() ? { id: itemDoc.id, ...itemDoc.data() } : null;
};

export const getItemsByRestaurant = async (restaurantId: string) => {
  const q = query(
    collection(db, 'items'), 
    where('restaurantId', '==', restaurantId),
    where('isActive', '==', true)
  );
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const getAllActiveItems = async (limitCount: number = 100) => {
  const q = query(
    collection(db, 'items'), 
    where('isActive', '==', true),
    limit(limitCount)
  );
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const updateItem = async (itemId: string, data: any) => {
  await updateDoc(doc(db, 'items', itemId), data);
};

export const deleteItem = async (itemId: string) => {
  await updateDoc(doc(db, 'items', itemId), { isActive: false });
};

// Reservation operations
export const createReservation = async (reservationData: any) => {
  const reservationRef = await addDoc(collection(db, 'reservations'), {
    ...reservationData,
    status: 'pending',
    createdAt: Timestamp.now()
  });
  return reservationRef.id;
};

export const getReservation = async (reservationId: string) => {
  const reservationDoc = await getDoc(doc(db, 'reservations', reservationId));
  return reservationDoc.exists() ? { id: reservationDoc.id, ...reservationDoc.data() } : null;
};

export const getUserReservations = async (userId: string) => {
  const q = query(collection(db, 'reservations'), where('userId', '==', userId));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const getRestaurantReservations = async (restaurantId: string) => {
  const q = query(collection(db, 'reservations'), where('restaurantId', '==', restaurantId));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const updateReservationStatus = async (reservationId: string, status: string) => {
  await updateDoc(doc(db, 'reservations', reservationId), { status });
};

// Real-time listeners
export const subscribeToItems = (callback: (items: any[]) => void) => {
  const q = query(collection(db, 'items'), where('isActive', '==', true));
  return onSnapshot(q, (snapshot) => {
    const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    callback(items);
  });
};

export const subscribeToRestaurantItems = (restaurantId: string, callback: (items: any[]) => void) => {
  const q = query(
    collection(db, 'items'), 
    where('restaurantId', '==', restaurantId),
    where('isActive', '==', true)
  );
  return onSnapshot(q, (snapshot) => {
    const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    callback(items);
  });
};

export const subscribeToRestaurantReservations = (restaurantId: string, callback: (reservations: any[]) => void) => {
  const q = query(collection(db, 'reservations'), where('restaurantId', '==', restaurantId));
  return onSnapshot(q, (snapshot) => {
    const reservations = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    callback(reservations);
  });
};

export const subscribeToUserReservations = (userId: string, callback: (reservations: any[]) => void) => {
  const q = query(collection(db, 'reservations'), where('userId', '==', userId));
  return onSnapshot(q, (snapshot) => {
    const reservations = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    callback(reservations);
  });
};

// Review operations
export const createReview = async (reviewData: any) => {
  const reviewRef = await addDoc(collection(db, 'reviews'), {
    ...reviewData,
    createdAt: Timestamp.now()
  });
  return reviewRef.id;
};

export const getRestaurantReviews = async (restaurantId: string) => {
  const q = query(
    collection(db, 'reviews'), 
    where('restaurantId', '==', restaurantId),
    orderBy('createdAt', 'desc')
  );
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const subscribeToRestaurantReviews = (restaurantId: string, callback: (reviews: any[]) => void) => {
  const q = query(
    collection(db, 'reviews'), 
    where('restaurantId', '==', restaurantId),
    orderBy('createdAt', 'desc')
  );
  return onSnapshot(q, (snapshot) => {
    const reviews = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    callback(reviews);
  });
};

// Business user operations (brands are now stored in users collection)
export const getAllBusinessUsers = async () => {
  const q = query(collection(db, 'users'), where('role', '==', 'business'));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const getBusinessUserById = async (userId: string) => {
  const userDoc = await getDoc(doc(db, 'users', userId));
  if (!userDoc.exists()) return null;
  const userData = userDoc.data();
  if (userData.role !== 'business') return null;
  return { id: userDoc.id, ...userData };
};

// Branch operations (restaurants grouped by owner)
export const getBranchesByOwner = async (ownerId: string) => {
  const q = query(collection(db, 'restaurants'), where('ownerId', '==', ownerId));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

// Get unique brands (restaurants grouped by brandName)
export const getUniqueBrands = async () => {
  const allRestaurants = await getAllRestaurants();
  const brandsMap = new Map();
  
  allRestaurants.forEach((restaurant: any) => {
    const brandName = restaurant.brandName || restaurant.name;
    if (!brandsMap.has(brandName)) {
      brandsMap.set(brandName, {
        ...restaurant,
        brandName,
        branchCount: 1
      });
    } else {
      const existing = brandsMap.get(brandName);
      existing.branchCount += 1;
    }
  });
  
  return Array.from(brandsMap.values());
};

// Get all branches of a specific brand
export const getBranchesByBrandName = async (brandName: string) => {
  const q = query(
    collection(db, 'restaurants'), 
    where('brandName', '==', brandName),
    where('isActive', '==', true)
  );
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

// ==================== ORDER OPERATIONS ====================

export interface Order {
  id?: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  restaurantId: string;
  restaurantName: string;
  ownerId: string; // Restaurant owner ID for easy querying
  items: {
    itemId: string;
    itemName: string;
    quantity: number;
    price: number;
    image?: string;
  }[];
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'completed' | 'cancelled';
  pickupCode?: string;
  pickupTime?: string;
  notes?: string;
  createdAt: any;
  updatedAt: any;
}

// Create a new order
export const createOrder = async (orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>) => {
  const orderRef = await addDoc(collection(db, 'orders'), {
    ...orderData,
    pickupCode: Math.random().toString(36).substring(2, 8).toUpperCase(),
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now()
  });
  return orderRef.id;
};

// Get orders for a specific restaurant owner
export const getOrdersByOwner = async (ownerId: string) => {
  const q = query(
    collection(db, 'orders'),
    where('ownerId', '==', ownerId),
    orderBy('createdAt', 'desc')
  );
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

// Get orders for a specific customer
export const getOrdersByCustomer = async (customerId: string) => {
  const q = query(
    collection(db, 'orders'),
    where('customerId', '==', customerId),
    orderBy('createdAt', 'desc')
  );
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

// Get orders for a specific restaurant
export const getOrdersByRestaurant = async (restaurantId: string) => {
  const q = query(
    collection(db, 'orders'),
    where('restaurantId', '==', restaurantId),
    orderBy('createdAt', 'desc')
  );
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

// Update order status
export const updateOrderStatus = async (orderId: string, status: Order['status']) => {
  const orderRef = doc(db, 'orders', orderId);
  await updateDoc(orderRef, {
    status,
    updatedAt: Timestamp.now()
  });
};

// Update entire order
export const updateOrder = async (orderId: string, updates: Partial<Order>) => {
  const orderRef = doc(db, 'orders', orderId);
  await updateDoc(orderRef, {
    ...updates,
    updatedAt: Timestamp.now()
  });
};

// Subscribe to orders for a restaurant owner (real-time)
export const subscribeToOwnerOrders = (ownerId: string, callback: (orders: any[]) => void) => {
  const q = query(
    collection(db, 'orders'),
    where('ownerId', '==', ownerId),
    orderBy('createdAt', 'desc')
  );
  return onSnapshot(q, (snapshot) => {
    const orders = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    callback(orders);
  });
};

// Subscribe to orders for a customer (real-time)
export const subscribeToCustomerOrders = (customerId: string, callback: (orders: any[]) => void) => {
  const q = query(
    collection(db, 'orders'),
    where('customerId', '==', customerId),
    orderBy('createdAt', 'desc')
  );
  return onSnapshot(q, (snapshot) => {
    const orders = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    callback(orders);
  });
};

