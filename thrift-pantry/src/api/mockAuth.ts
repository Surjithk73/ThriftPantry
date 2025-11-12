// Mock authentication for demo purposes
// This simulates a backend API without needing a real server

import { LoginCredentials, RegisterData, AuthResponse, User } from '../types';

// Simulated delay to mimic API call
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Generate a random token
const generateToken = () => {
  return 'mock_token_' + Math.random().toString(36).substring(2) + Date.now();
};

// Get users from localStorage (simulated database)
const getUsers = (): User[] => {
  const users = localStorage.getItem('mock_users');
  return users ? JSON.parse(users) : [];
};

// Save users to localStorage
const saveUsers = (users: User[]) => {
  localStorage.setItem('mock_users', JSON.stringify(users));
};

// Initialize with demo users
const initDemoUsers = () => {
  const users = getUsers();
  if (users.length === 0) {
    const demoUsers: User[] = [
      {
        id: 'demo_user_1',
        email: 'user@example.com',
        name: 'Demo User',
        role: 'user',
        password: 'password123', // In real app, this would be hashed
      },
      {
        id: 'demo_business_1',
        email: 'business@example.com',
        name: 'Demo Business',
        role: 'business',
        password: 'password123',
      },
    ];
    saveUsers(demoUsers);
  }
};

// Initialize demo users
initDemoUsers();

export const mockAuthAPI = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    await delay(800); // Simulate network delay

    const users = getUsers();
    const user = users.find(
      (u) => u.email === credentials.email && u.password === credentials.password
    );

    if (!user) {
      throw new Error('Invalid email or password');
    }

    // Don't return password in response
    const { password, ...userWithoutPassword } = user;

    return {
      user: userWithoutPassword as User,
      token: generateToken(),
    };
  },

  register: async (data: RegisterData): Promise<AuthResponse> => {
    await delay(1000); // Simulate network delay

    const users = getUsers();

    // Check if user already exists
    if (users.some((u) => u.email === data.email)) {
      throw new Error('User with this email already exists');
    }

    // Create new user
    const newUser: User = {
      id: 'user_' + Date.now(),
      email: data.email,
      name: data.name,
      role: data.role,
      password: data.password, // In real app, this would be hashed
    };

    users.push(newUser);
    saveUsers(users);

    // Don't return password in response
    const { password, ...userWithoutPassword } = newUser;

    return {
      user: userWithoutPassword as User,
      token: generateToken(),
    };
  },

  googleAuth: async (_idToken: string): Promise<AuthResponse> => {
    await delay(800);

    // For demo purposes, create a user from Google token
    const email = 'google_' + Date.now() + '@gmail.com';
    const users = getUsers();

    const newUser: User = {
      id: 'google_user_' + Date.now(),
      email,
      name: 'Google User',
      role: 'user',
    };

    users.push(newUser);
    saveUsers(users);

    return {
      user: newUser,
      token: generateToken(),
    };
  },

  phoneAuth: async (_idToken: string, phoneNumber: string): Promise<AuthResponse> => {
    await delay(800);

    // For demo purposes, create a user from phone
    const users = getUsers();

    const newUser: User = {
      id: 'phone_user_' + Date.now(),
      email: phoneNumber + '@phone.local',
      name: 'Phone User',
      role: 'user',
    };

    users.push(newUser);
    saveUsers(users);

    return {
      user: newUser,
      token: generateToken(),
    };
  },
};

