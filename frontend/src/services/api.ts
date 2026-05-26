import axios from 'axios';
import type { MenuItem, Reservation, ContactForm, GalleryImage, ApiResponse } from '../types';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: { 'Content-Type': 'application/json' },
});

// Menu
export const fetchMenuItems = (params?: { category?: string; featured?: boolean }) =>
  api.get<ApiResponse<MenuItem[]>>('/menu', { params }).then((r) => r.data);

export const fetchMenuItemById = (id: string) =>
  api.get<ApiResponse<MenuItem>>(`/menu/${id}`).then((r) => r.data);

// Reservations
export const createReservation = (data: Omit<Reservation, '_id' | 'status'>) =>
  api.post<ApiResponse<Reservation>>('/reservations', data).then((r) => r.data);

// Contact
export const sendContactMessage = (data: ContactForm) =>
  api.post<ApiResponse<ContactForm>>('/contact', data).then((r) => r.data);

// Gallery
export const fetchGalleryImages = (params?: { category?: string }) =>
  api.get<ApiResponse<GalleryImage[]>>('/gallery', { params }).then((r) => r.data);

export default api;
