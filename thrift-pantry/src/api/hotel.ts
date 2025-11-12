import { 
  collection, 
  doc, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc,
  query,
  orderBy,
  onSnapshot
} from 'firebase/firestore';
import { db } from '../config/firebase';
import { Bag } from '../types';

// Collection references
const BAGS_COLLECTION = 'hotelBags';
const ORDERS_COLLECTION = 'hotelOrders';

// Helper to get user-specific collection path
const getUserBagsCollection = (userId: string) => {
  return collection(db, 'hotels', userId, BAGS_COLLECTION);
};

const getUserOrdersCollection = (userId: string) => {
  return collection(db, 'hotels', userId, ORDERS_COLLECTION);
};

// ==================== BAGS OPERATIONS ====================

/**
 * Get all bags for a specific hotel
 */
export const getBags = async (userId: string): Promise<Bag[]> => {
  try {
    const bagsRef = getUserBagsCollection(userId);
    const q = query(bagsRef, orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    
    const bags: Bag[] = [];
    querySnapshot.forEach((doc) => {
      bags.push({ id: doc.id, ...doc.data() } as Bag);
    });
    
    return bags;
  } catch (error) {
    console.error('Error fetching bags:', error);
    return [];
  }
};

/**
 * Add a new bag
 */
export const addBag = async (userId: string, bagData: Omit<Bag, 'id'>): Promise<Bag | null> => {
  try {
    const bagsRef = getUserBagsCollection(userId);
    const docRef = await addDoc(bagsRef, {
      ...bagData,
      createdAt: bagData.createdAt || new Date().toISOString(),
    });
    
    const newBag = { id: docRef.id, ...bagData };
    return newBag;
  } catch (error) {
    console.error('Error adding bag:', error);
    return null;
  }
};

/**
 * Update a bag
 */
export const updateBag = async (userId: string, bagId: string, updates: Partial<Bag>): Promise<boolean> => {
  try {
    const bagRef = doc(db, 'hotels', userId, BAGS_COLLECTION, bagId);
    await updateDoc(bagRef, updates);
    return true;
  } catch (error) {
    console.error('Error updating bag:', error);
    return false;
  }
};

/**
 * Delete a bag
 */
export const deleteBag = async (userId: string, bagId: string): Promise<boolean> => {
  try {
    const bagRef = doc(db, 'hotels', userId, BAGS_COLLECTION, bagId);
    await deleteDoc(bagRef);
    return true;
  } catch (error) {
    console.error('Error deleting bag:', error);
    return false;
  }
};

/**
 * Listen to real-time bag updates
 */
export const subscribeToBags = (userId: string, callback: (bags: Bag[]) => void) => {
  const bagsRef = getUserBagsCollection(userId);
  const q = query(bagsRef, orderBy('createdAt', 'desc'));
  
  return onSnapshot(q, (querySnapshot) => {
    const bags: Bag[] = [];
    querySnapshot.forEach((doc) => {
      bags.push({ id: doc.id, ...doc.data() } as Bag);
    });
    callback(bags);
  });
};

// ==================== ORDERS OPERATIONS ====================

export interface OrderWithCustomer {
  id: string;
  userId: string;
  bagId: string;
  bag?: Bag;
  quantity: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  pickupCode: string;
  reservedAt: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress?: string;
}

/**
 * Get all orders for a specific hotel
 */
export const getOrders = async (userId: string): Promise<OrderWithCustomer[]> => {
  try {
    const ordersRef = getUserOrdersCollection(userId);
    const q = query(ordersRef, orderBy('reservedAt', 'desc'));
    const querySnapshot = await getDocs(q);
    
    const orders: OrderWithCustomer[] = [];
    querySnapshot.forEach((doc) => {
      orders.push({ id: doc.id, ...doc.data() } as OrderWithCustomer);
    });
    
    return orders;
  } catch (error) {
    console.error('Error fetching orders:', error);
    return [];
  }
};

/**
 * Add a new order
 */
export const addOrder = async (userId: string, orderData: Omit<OrderWithCustomer, 'id'>): Promise<OrderWithCustomer | null> => {
  try {
    const ordersRef = getUserOrdersCollection(userId);
    const docRef = await addDoc(ordersRef, {
      ...orderData,
      reservedAt: orderData.reservedAt || new Date().toISOString(),
    });
    
    const newOrder = { id: docRef.id, ...orderData };
    return newOrder;
  } catch (error) {
    console.error('Error adding order:', error);
    return null;
  }
};

/**
 * Update an order (e.g., accept/reject)
 */
export const updateOrder = async (userId: string, orderId: string, updates: Partial<OrderWithCustomer>): Promise<boolean> => {
  try {
    const orderRef = doc(db, 'hotels', userId, ORDERS_COLLECTION, orderId);
    await updateDoc(orderRef, updates);
    return true;
  } catch (error) {
    console.error('Error updating order:', error);
    return false;
  }
};

/**
 * Listen to real-time order updates
 */
export const subscribeToOrders = (userId: string, callback: (orders: OrderWithCustomer[]) => void) => {
  const ordersRef = getUserOrdersCollection(userId);
  const q = query(ordersRef, orderBy('reservedAt', 'desc'));
  
  return onSnapshot(q, (querySnapshot) => {
    const orders: OrderWithCustomer[] = [];
    querySnapshot.forEach((doc) => {
      orders.push({ id: doc.id, ...doc.data() } as OrderWithCustomer);
    });
    callback(orders);
  });
};

// ==================== INITIAL DATA SEEDING ====================

/**
 * Initialize hotel data with mock data (only if collection is empty)
 */
export const initializeHotelData = async (
  userId: string, 
  mockBags: Bag[], 
  mockOrders: OrderWithCustomer[]
): Promise<void> => {
  try {
    // Check if bags already exist
    const existingBags = await getBags(userId);
    
    if (existingBags.length === 0) {
      // Seed with mock bags
      const bagsRef = getUserBagsCollection(userId);
      for (const bag of mockBags) {
        await addDoc(bagsRef, bag);
      }
      console.log('Initial bags seeded');
    }
    
    // Check if orders already exist
    const existingOrders = await getOrders(userId);
    
    if (existingOrders.length === 0) {
      // Seed with mock orders
      const ordersRef = getUserOrdersCollection(userId);
      for (const order of mockOrders) {
        await addDoc(ordersRef, order);
      }
      console.log('Initial orders seeded');
    }
  } catch (error) {
    console.error('Error initializing hotel data:', error);
  }
};

