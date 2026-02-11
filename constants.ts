import { Property, PropertyType, ListingStatus } from './types';

export const CITIES = ['Chennai', 'Coimbatore', 'Madurai', 'Trichy', 'Salem', 'Tirunelveli'];

export const AMENITIES_LIST = [
  'Swimming Pool', 'Gym', 'Car Parking', '24/7 Security', 'Power Backup', 
  'Club House', 'Garden', 'Children Play Area', 'Lift'
];

export const SAMPLE_PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'Luxury 3BHK Apartment in Adyar',
    description: 'Spacious 3BHK apartment with sea view, modern amenities, and close to IT parks. Perfectly ventilated with ample natural light.',
    price: 15000000,
    location: {
      city: 'Chennai',
      area: 'Adyar',
      pincode: '600020'
    },
    features: {
      bedrooms: 3,
      bathrooms: 3,
      areaSqFt: 1800,
      type: PropertyType.APARTMENT,
      furnished: 'Semi-Furnished'
    },
    amenities: ['Swimming Pool', 'Gym', 'Car Parking', '24/7 Security'],
    images: [
      'https://picsum.photos/800/600?random=1',
      'https://picsum.photos/800/600?random=2'
    ],
    status: ListingStatus.AVAILABLE,
    postedBy: {
      name: 'Rajesh Kumar',
      contact: '+91 9876543210',
      type: 'Owner'
    },
    createdAt: '2023-10-15'
  },
  {
    id: '2',
    title: 'Independent Villa in RS Puram',
    description: 'Beautiful vintage style villa with private garden in the heart of Coimbatore.',
    price: 25000000,
    location: {
      city: 'Coimbatore',
      area: 'RS Puram',
      pincode: '641002'
    },
    features: {
      bedrooms: 4,
      bathrooms: 4,
      areaSqFt: 3200,
      type: PropertyType.VILLA,
      furnished: 'Fully Furnished'
    },
    amenities: ['Garden', 'Car Parking', 'Power Backup'],
    images: [
      'https://picsum.photos/800/600?random=3',
      'https://picsum.photos/800/600?random=4'
    ],
    status: ListingStatus.AVAILABLE,
    postedBy: {
      name: 'Coimbatore Estates',
      contact: '+91 9898989898',
      type: 'Broker'
    },
    createdAt: '2023-10-18'
  },
  {
    id: '3',
    title: 'Affordable 2BHK near Meenakshi Temple',
    description: 'Compact and cozy 2BHK apartment suitable for small families, walking distance to temple.',
    price: 4500000,
    location: {
      city: 'Madurai',
      area: 'Simmakkal',
      pincode: '625001'
    },
    features: {
      bedrooms: 2,
      bathrooms: 2,
      areaSqFt: 950,
      type: PropertyType.APARTMENT,
      furnished: 'Unfurnished'
    },
    amenities: ['24/7 Security', 'Lift'],
    images: [
      'https://picsum.photos/800/600?random=5'
    ],
    status: ListingStatus.SOLD,
    postedBy: {
      name: 'Senthil',
      contact: '+91 9123456780',
      type: 'Owner'
    },
    createdAt: '2023-09-01'
  },
  {
    id: '4',
    title: 'Commercial Space in OMR',
    description: 'Premium office space on the IT corridor, suitable for startups and MNCs.',
    price: 50000000,
    location: {
      city: 'Chennai',
      area: 'OMR',
      pincode: '600097'
    },
    features: {
      bedrooms: 0,
      bathrooms: 4,
      areaSqFt: 5000,
      type: PropertyType.COMMERCIAL,
      furnished: 'Warm Shell'
    },
    amenities: ['Central AC', 'Lift', 'Power Backup', 'Cafeteria'],
    images: [
      'https://picsum.photos/800/600?random=6'
    ],
    status: ListingStatus.AVAILABLE,
    postedBy: {
      name: 'Tech Parks Pvt Ltd',
      contact: '+91 9000011111',
      type: 'Builder'
    },
    createdAt: '2023-10-20'
  }
];