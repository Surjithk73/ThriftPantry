import apiClient from './client';
import { Bag, BagDetails, CreateBagData } from '../types';

export const bagsAPI = {
  getBags: async (): Promise<Bag[]> => {
    const response = await apiClient.get<Bag[]>('/bags');
    return response.data;
  },

  getBagById: async (id: string): Promise<BagDetails> => {
    const response = await apiClient.get<BagDetails>(`/bags/${id}`);
    return response.data;
  },

  createBag: async (data: CreateBagData): Promise<Bag> => {
    const response = await apiClient.post<Bag>('/bags', data);
    return response.data;
  },

  updateBag: async (id: string, data: Partial<CreateBagData>): Promise<Bag> => {
    const response = await apiClient.put<Bag>(`/bags/${id}`, data);
    return response.data;
  },

  deleteBag: async (id: string): Promise<void> => {
    await apiClient.delete(`/bags/${id}`);
  },

  getBusinessBags: async (): Promise<Bag[]> => {
    const response = await apiClient.get<Bag[]>('/bags/business/my-bags');
    return response.data;
  },
};

