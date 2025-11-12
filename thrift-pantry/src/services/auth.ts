import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  User as FirebaseUser
} from 'firebase/auth';
import { auth, googleProvider } from '../config/firebase';
import { 
  createUser, 
  getUser, 
  createCustomer,
  getCustomer,
  createRestaurant, 
  getRestaurantByOwner,
  updateUser 
} from './firestore';
import { AuthResponse } from '../types';

export const registerWithEmail = async (
  email: string, 
  password: string, 
  name: string, 
  role: 'user' | 'business',
  restaurantName?: string,
  restaurantDetails?: any
): Promise<AuthResponse> => {
  try {
    // Create Firebase Auth user
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const firebaseUser = userCredential.user;

    let restaurantId: string | undefined;

    // Create Firestore document based on role
    if (role === 'user') {
      // Customer accounts go to 'customers' collection (no mock data)
      await createCustomer(firebaseUser.uid, {
        email,
        name,
        role: 'user'
      });
    } else {
      // Business accounts go to 'users' collection
      await createUser(firebaseUser.uid, {
        email,
        name,
        role
      });
    }

    // If business, create restaurant
    if (role === 'business' && restaurantName) {
      restaurantId = await createRestaurant({
        ownerId: firebaseUser.uid,
        name: restaurantName,
        description: restaurantDetails?.description || '',
        address: restaurantDetails?.address || '',
        phone: restaurantDetails?.phone || '',
        email,
        image: restaurantDetails?.image || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80',
        cuisine: restaurantDetails?.cuisine || []
      });

      // Update user with restaurantId
      await updateUser(firebaseUser.uid, { restaurantId });
    }

    return {
      token: await firebaseUser.getIdToken(),
      user: {
        id: firebaseUser.uid,
        email: firebaseUser.email || '',
        name,
        role,
        restaurantId,
        createdAt: new Date().toISOString()
      }
    };
  } catch (error: any) {
    console.error('Registration error:', error);
    throw new Error(error.message || 'Registration failed');
  }
};

export const loginWithEmail = async (
  email: string, 
  password: string
): Promise<AuthResponse> => {
  try {
    // Sign in with Firebase Auth
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const firebaseUser = userCredential.user;

    // Get user data from Firestore - check both collections
    let userData = await getUser(firebaseUser.uid);
    
    // If not in users collection, check customers collection
    if (!userData) {
      userData = await getCustomer(firebaseUser.uid);
    }

    if (!userData) {
      throw new Error('User data not found');
    }

    // If business, get restaurant data
    let restaurantId;
    if (userData.role === 'business') {
      const restaurant = await getRestaurantByOwner(firebaseUser.uid);
      restaurantId = restaurant?.id;
    }

    return {
      token: await firebaseUser.getIdToken(),
      user: {
        id: firebaseUser.uid,
        email: firebaseUser.email || '',
        name: userData.name || '',
        role: userData.role || 'user',
        restaurantId,
        createdAt: userData.createdAt?.toDate?.().toISOString() || new Date().toISOString()
      }
    };
  } catch (error: any) {
    console.error('Login error:', error);
    throw new Error(error.message || 'Login failed');
  }
};

export const logoutUser = async (): Promise<void> => {
  try {
    await signOut(auth);
  } catch (error: any) {
    console.error('Logout error:', error);
    throw new Error(error.message || 'Logout failed');
  }
};

export const getCurrentAuthUser = (): FirebaseUser | null => {
  return auth.currentUser;
};

export const loginWithGoogle = async (): Promise<AuthResponse> => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const firebaseUser = result.user;

    // Check if user exists in Firestore - check both collections
    let userData = await getUser(firebaseUser.uid);
    
    if (!userData) {
      userData = await getCustomer(firebaseUser.uid);
    }

    // If user doesn't exist, create a new customer document (no mock data)
    if (!userData) {
      await createCustomer(firebaseUser.uid, {
        email: firebaseUser.email || '',
        name: firebaseUser.displayName || 'User',
        role: 'user', // Default to user role for Google sign-in
      });

      userData = {
        email: firebaseUser.email || '',
        name: firebaseUser.displayName || 'User',
        role: 'user',
      };
    }

    return {
      token: await firebaseUser.getIdToken(),
      user: {
        id: firebaseUser.uid,
        email: firebaseUser.email || '',
        name: userData.name || firebaseUser.displayName || '',
        role: userData.role || 'user',
        createdAt: userData.createdAt?.toDate?.().toISOString() || new Date().toISOString()
      }
    };
  } catch (error: any) {
    console.error('Google login error:', error);
    throw new Error(error.message || 'Google login failed');
  }
};

