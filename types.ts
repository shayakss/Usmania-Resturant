
export interface MenuItem {
  id: string;
  name: string;
  category: string;
  price?: string;
  rating: number;
  image: string;
  description: string;
  featured?: boolean;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  text: string;
  source: 'Google' | 'Website';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PopularTimeData {
  hour: string;
  occupancy: number; // 0-100
}

export interface GalleryItem {
  id: string;
  image: string;
  category: 'Interior' | 'Food' | 'Events' | 'Exterior';
  caption: string;
}
