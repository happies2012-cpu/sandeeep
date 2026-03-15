import { LucideIcon } from "lucide-react";

export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  description: string;
  pricePerDay: number;
  pricePerHour?: number;
  location: string;
  latitude?: number;
  longitude?: number;
  transmission: 'Automatic' | 'Manual';
  fuelType: 'Petrol' | 'Diesel' | 'Electric' | 'Hybrid';
  seats: number;
  features: string[];
  images: string[];
  isAvailable: boolean;
  ownerId: string;
  rating: number;
  reviewsCount: number;
}

export interface User {
  id: string;
  name?: string;
  email?: string;
  image?: string;
  role: 'ADMIN' | 'OWNER' | 'CUSTOMER';
}

export interface NavItem {
  title: string;
  href: string;
  icon?: LucideIcon;
  disabled?: boolean;
}
