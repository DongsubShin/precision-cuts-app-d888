import apiClient from './api-client';
import { Service, QueueEntry } from '../../types';

export const bookingService = {
  getServices: async (): Promise<Service[]> => {
    const { data } = await apiClient.get('/services');
    return data;
  },
  getLiveQueue: async (): Promise<QueueEntry[]> => {
    const { data } = await apiClient.get('/queue/live');
    return data;
  },
  joinQueue: async (payload: { name: string; phone: string; serviceId: string }) => {
    const { data } = await apiClient.post('/queue/join', payload);
    return data;
  },
};