import apiClient from './client';
import { Store, SearchFilters } from '../types';

export const storesAPI = {
  getStores: async (filters?: SearchFilters): Promise<Store[]> => {
    const response = await apiClient.get<Store[]>('/stores', { params: filters });
    return response.data;
  },

  getStoreById: async (id: string): Promise<Store> => {
    const response = await apiClient.get<Store>(`/stores/${id}`);
    return response.data;
  },

  getNearbyStores: async (lat: number, lng: number, radius: number = 10): Promise<Store[]> => {
    const response = await apiClient.get<Store[]>('/stores/nearby', {
      params: { lat, lng, radius },
    });
    return response.data;
  },
};

