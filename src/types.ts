export type Role = 'user' | 'owner';

export type View =
  | 'login'
  | 'register'
  | 'dashboard'
  | 'property'
  | 'payment'
  | 'messages'
  | 'favorites'
  | 'profile'
  | 'owner'
  | 'settings';

export interface Property {
  id: string;
  title: string;
  city: string;
  address: string;
  price: number;
  surface: number;
  bedrooms: number;
  bathrooms: number;
  rating: number;
  reviews: number;
  type: 'Appartement' | 'Villa' | 'Studio' | 'Maison' | 'Riad';
  image: string;
  gallery: string[];
  description: string;
  amenities: {
    parking: boolean;
    wifi: boolean;
    ac: boolean;
    pool: boolean;
    garden: boolean;
  };
  lat: number;
  lng: number;
  available: boolean;
  ownerId: string;
}

export interface Conversation {
  id: string;
  name: string;
  role: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
  messages: Message[];
}

export interface Message {
  id: string;
  fromMe: boolean;
  text: string;
  time: string;
}

export interface Booking {
  id: string;
  propertyId: string;
  propertyTitle: string;
  propertyImage: string;
  startDate: string;
  endDate: string;
  nights: number;
  total: number;
  status: 'confirmed' | 'pending' | 'completed' | 'cancelled';
}

export interface PaymentRecord {
  id: string;
  date: string;
  amount: number;
  method: string;
  propertyTitle: string;
  status: 'paid' | 'refunded';
}

export interface User {
  name: string;
  email: string;
  phone: string;
  role: Role;
  avatar: string;
}

export interface OwnerProperty {
  id: string;
  title: string;
  city: string;
  price: number;
  bookings: number;
  status: 'active' | 'inactive';
  image: string;
  calendarEnabled: boolean;
}
