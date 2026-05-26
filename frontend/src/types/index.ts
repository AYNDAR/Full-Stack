export interface MenuItem {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: 'espresso' | 'filter' | 'specialty' | 'tea' | 'pastry' | 'seasonal';
  image: string;
  tags: string[];
  isAvailable: boolean;
  featured: boolean;
  createdAt: string;
}

export interface Reservation {
  _id?: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  specialRequests?: string;
  status?: 'pending' | 'confirmed' | 'cancelled';
}

export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface GalleryImage {
  _id: string;
  title: string;
  description: string;
  url: string;
  category: 'interior' | 'coffee' | 'food' | 'events' | 'team';
  order: number;
}

export interface TourScene {
  id: string;
  title: string;
  panorama: string;
  hotSpots?: TourHotspot[];
  thumbnail?: string;
}

export interface TourHotspot {
  pitch: number;
  yaw: number;
  type: 'scene' | 'info';
  text: string;
  sceneId?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  count?: number;
}

export interface CartItem extends MenuItem {
  quantity: number;
}
