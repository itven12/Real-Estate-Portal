export enum PropertyType {
  APARTMENT = 'Apartment',
  VILLA = 'Villa',
  PLOT = 'Plot',
  COMMERCIAL = 'Commercial'
}

export enum ListingStatus {
  AVAILABLE = 'Available',
  SOLD = 'Sold',
  RENTED = 'Rented'
}

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  location: {
    city: string;
    area: string;
    pincode: string;
    lat?: number;
    lng?: number;
  };
  features: {
    bedrooms: number;
    bathrooms: number;
    areaSqFt: number;
    type: PropertyType;
    furnished: string;
  };
  amenities: string[];
  images: string[];
  status: ListingStatus;
  postedBy: {
    name: string;
    contact: string;
    type: 'Owner' | 'Broker' | 'Builder';
  };
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Buyer' | 'Seller' | 'Admin' | 'Agent';
}

export interface FilterState {
  city: string;
  type: PropertyType | '';
  minPrice: number;
  maxPrice: number;
  bedrooms: number | '';
}