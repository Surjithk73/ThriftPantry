import apiClient from './client';
import { mockAuthAPI } from './mockAuth';
import { LoginCredentials, RegisterData, AuthResponse } from '../types';

// Use mock auth for demo purposes (no backend needed)
const USE_MOCK_AUTH = true;

export const authAPI = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    if (USE_MOCK_AUTH) {
      return mockAuthAPI.login(credentials);
    }
    const response = await apiClient.post<AuthResponse>('/auth/login', credentials);
    return response.data;
  },

  register: async (data: RegisterData): Promise<AuthResponse> => {
    if (USE_MOCK_AUTH) {
      return mockAuthAPI.register(data);
    }
    const response = await apiClient.post<AuthResponse>('/auth/register', data);
    return response.data;
  },

  logout: async (): Promise<void> => {
    if (USE_MOCK_AUTH) {
      // Just clear local storage for mock
      return Promise.resolve();
    }
    await apiClient.post('/auth/logout');
  },

  getCurrentUser: async () => {
    if (USE_MOCK_AUTH) {
      // Return user from localStorage
      const user = localStorage.getItem('user');
      return user ? JSON.parse(user) : null;
    }
    const response = await apiClient.get('/auth/me');
    return response.data;
  },

  googleAuth: async (idToken: string): Promise<AuthResponse> => {
    if (USE_MOCK_AUTH) {
      return mockAuthAPI.googleAuth(idToken);
    }
    const response = await apiClient.post<AuthResponse>('/auth/google', { idToken });
    return response.data;
  },

  phoneAuth: async (idToken: string, phoneNumber: string): Promise<AuthResponse> => {
    if (USE_MOCK_AUTH) {
      return mockAuthAPI.phoneAuth(idToken, phoneNumber);
    }
    const response = await apiClient.post<AuthResponse>('/auth/phone', { idToken, phoneNumber });
    return response.data;
  },
};

