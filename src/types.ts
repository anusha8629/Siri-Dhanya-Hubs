export type Language = 'en' | 'kn';

export type UserRole = 'farmer' | 'consumer' | 'fpo';

export interface Millet {
  id: string;
  name: { en: string; kn: string };
  scientificName: string;
  description: { en: string; kn: string };
  benefits: { en: string; kn: string }[];
  nutritionalInfo: {
    protein: string;
    fiber: string;
    giIndex: number;
    iron?: string;
  };
  suitableFor: string[];
}

export interface MandiPrice {
  id: string;
  milletId: string;
  city: { en: string; kn: string };
  price: number; // Correct price per quintal
  previousPrice: number;
  lastUpdated: string;
  trend: 'up' | 'down' | 'stable';
}

export interface PriceTrend {
  date: string;
  price: number;
}

export interface Recipe {
  id: string;
  title: { en: string; kn: string };
  milletType: string;
  ingredients: { en: string; kn: string }[];
  instructions: { en: string; kn: string }[];
  image: string;
  prepTime: string;
  servings: number;
}

export interface FPO {
  id: string;
  name: string;
  location: { en: string; kn: string };
  contact: string;
  stock: { milletId: string; quantity: string }[];
}
