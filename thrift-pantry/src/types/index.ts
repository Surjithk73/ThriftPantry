// User and Authentication Types
export interface User {
  id: string;
  email: string;
  name?: string;
  role: 'user' | 'business';
  restaurantId?: string;
  createdAt?: string;
  password?: string; // Only used internally for mock auth
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  confirmPassword: string;
  name?: string;
  role: 'user' | 'business';
}

// Store Types
export interface Store {
  id: string;
  name: string;
  brandName?: string; // Brand name for grouping (e.g., "Zaitoon")
  branchName?: string; // Branch location (e.g., "Adyar", "Velachery")
  description: string;
  address: string;
  location: {
    lat: number;
    lng: number;
  };
  image: string;
  cuisine?: string;
  rating?: number;
  distance?: number;
  activeBags: number;
  hours?: {
    monday?: string;
    tuesday?: string;
    wednesday?: string;
    thursday?: string;
    friday?: string;
    saturday?: string;
    sunday?: string;
  };
  phone?: string;
  email?: string;
  website?: string;
}

// Bag Types
export interface Bag {
  id: string;
  storeId: string;
  storeName: string;
  title: string;
  description: string;
  contents: string[];
  price: number;
  originalPrice: number;
  availableQuantity: number;
  pickupTimeStart: string;
  pickupTimeEnd: string;
  image: string;
  createdAt: string;
  dietaryTags?: string[]; // e.g., ['Vegan', 'Gluten-Free', 'Vegetarian', 'Halal', 'Kosher']
  allergens?: string[]; // e.g., ['Contains: Nuts', 'Contains: Dairy', 'Contains: Eggs']
  isFavorite?: boolean;
}

export interface BagDetails extends Bag {
  store: Store;
}

// Reservation Types
export interface Reservation {
  id: string;
  bagId: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  restaurantId: string;
  restaurantName: string;
  branchName?: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  quantity: number;
  totalPrice: number;
  pickupCode: string;
  reservedAt: string;
  pickupTime?: string;
  bag?: Bag;
}

// Filter and Search Types
export interface SearchFilters {
  query?: string;
  cuisine?: string;
  maxPrice?: number;
  maxDistance?: number;
  location?: {
    lat: number;
    lng: number;
  };
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

// Business Dashboard Types
export interface BusinessStats {
  totalBags: number;
  activeBags: number;
  totalRevenue: number;
  totalReservations: number;
}

export interface CreateBagData {
  title: string;
  description: string;
  contents: string[];
  price: number;
  originalPrice: number;
  availableQuantity: number;
  pickupTimeStart: string;
  pickupTimeEnd: string;
  image?: string;
}

// Review Types
export interface Review {
  id: string;
  restaurantId: string;
  storeId: string;
  userId: string;
  userName: string;
  userEmail: string;
  userAvatar?: string;
  bagId?: string;
  rating: number;
  comment: string;
  createdAt: string;
  date: string;
  helpful: number;
}

export interface CreateReviewData {
  rating: number;
  comment: string;
}

