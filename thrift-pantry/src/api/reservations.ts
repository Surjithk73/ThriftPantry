import apiClient from './client';
import { Reservation } from '../types';

export const reservationsAPI = {
  createReservation: async (bagId: string, quantity: number): Promise<Reservation> => {
    const response = await apiClient.post<Reservation>('/reservations', { bagId, quantity });
    return response.data;
  },

  getUserReservations: async (): Promise<Reservation[]> => {
    const response = await apiClient.get<Reservation[]>('/reservations/user');
    return response.data;
  },

  getBusinessReservations: async (): Promise<Reservation[]> => {
    const response = await apiClient.get<Reservation[]>('/reservations/business');
    return response.data;
  },

  updateReservationStatus: async (
    id: string,
    status: 'confirmed' | 'completed' | 'cancelled'
  ): Promise<Reservation> => {
    const response = await apiClient.patch<Reservation>(`/reservations/${id}`, { status });
    return response.data;
  },
};

