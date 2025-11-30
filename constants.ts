
import { MenuItem, Review, FaqItem, PopularTimeData, GalleryItem } from './types';

export const RESTAURANT_INFO = {
  name: "Usmania Restaurant",
  address: "Old Pishin Stop, Khojak Rd, near University Law College, Model Town, Quetta, 87300",
  phone: "(081) 2829629",
  hours: "Opens 12 PM Daily",
  rating: 4.1,
  reviewCount: 2706,
  tagline: "Serving premium quality food at the highest standards.",
  mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3450.418298765432!2d66.9750!3d30.1798!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDEwJzQ3LjMiTiA2NsKwNTgnMzAuMCJF!5e0!3m2!1sen!2s!4v1600000000000!5m2!1sen!2s", // Placeholder coordinates for demo
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'm1',
    name: "Mutton Rosh",
    category: "Specialties",
    price: "PKR 1800",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1547928576-a4a33237cbc3?q=80&w=800&auto=format&fit=crop",
    description: "Traditional Balochi salted meat soup, slow-cooked to perfection.",
    featured: true
  },
  {
    id: 'm2',
    name: "Tandoori Fish",
    category: "Seafood",
    price: "PKR 1500",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=800&auto=format&fit=crop",
    description: "Whole fish marinated in special spices and grilled in a tandoor.",
    featured: true
  },
  {
    id: 'm3',
    name: "Chicken Handi",
    category: "Curry",
    price: "PKR 1200",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?q=80&w=800&auto=format&fit=crop",
    description: "Creamy boneless chicken curry cooked in an earthen pot.",
    featured: true
  },
  {
    id: 'm4',
    name: "Usmania Special Fried Rice",
    category: "Rice",
    price: "PKR 850",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb74b?q=80&w=800&auto=format&fit=crop",
    description: "Chef's special recipe with mix vegetables, egg, and chicken.",
  },
  {
    id: 'm5',
    name: "Russian Salad",
    category: "Starters",
    price: "PKR 500",
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop",
    description: "Creamy fruit and vegetable salad.",
  },
  {
    id: 'm6',
    name: "Hot N Sour Soup",
    category: "Soup",
    price: "PKR 450",
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=800&auto=format&fit=crop",
    description: "Spicy and tangy soup with chicken and vegetables.",
  },
  {
    id: 'm7',
    name: "Mutton Ribs",
    category: "Barbecue",
    price: "PKR 2200",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop",
    description: "Succulent mutton ribs grilled over charcoal.",
    featured: true
  },
  {
    id: 'm8',
    name: "Chicken Cheese Steak",
    category: "Continental",
    price: "PKR 1400",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=800&auto=format&fit=crop",
    description: "Grilled chicken steak topped with melted cheese and sauce.",
  },
  {
    id: 'm9',
    name: "Mix Barbacoa Plate",
    category: "Platters",
    price: "PKR 2500",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800&auto=format&fit=crop",
    description: "A platter of mixed kababs, tikka, and ribs.",
  },
  {
    id: 'm10',
    name: "Manchurian With Rice",
    category: "Chinese",
    price: "PKR 950",
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?q=80&w=800&auto=format&fit=crop",
    description: "Classic chicken manchurian served with egg fried rice.",
  },
  {
    id: 'm11',
    name: "Mix Kebab",
    category: "Barbecue",
    price: "PKR 1100",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=800&auto=format&fit=crop",
    description: "Assortment of Seekh Kebab and Reshmi Kebab.",
  },
  {
    id: 'm12',
    name: "Finger Fish",
    category: "Seafood",
    price: "PKR 1200",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1599307767316-77e30129a080?q=80&w=800&auto=format&fit=crop",
    description: "Crispy fried fish strips served with tartar sauce.",
  },
  {
    id: 'm13',
    name: "Kheer",
    category: "Dessert",
    price: "PKR 300",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1517244683847-7456b63c5969?q=80&w=800&auto=format&fit=crop",
    description: "Traditional rice pudding with nuts.",
  },
  {
    id: 'm14',
    name: "Chicken With Almond",
    category: "Specialties",
    price: "PKR 1300",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1631296244760-48866579da22?q=80&w=800&auto=format&fit=crop",
    description: "Rich white gravy chicken with almonds.",
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    author: "Ahmed Khan",
    rating: 5,
    date: "2 weeks ago",
    text: "The Mutton Rosh is absolutely authentic. Best place in Quetta for family dining.",
    source: "Google"
  },
  {
    id: 'r2',
    author: "Sarah Bilal",
    rating: 4,
    date: "1 month ago",
    text: "Great ambience and the Russian salad was fresh. Service was a bit slow due to rush.",
    source: "Google"
  },
  {
    id: 'r3',
    author: "Muhammad Ali",
    rating: 5,
    date: "3 days ago",
    text: "Main gai ho hotel mein. It’s a nice place, service is good. Highly recommended for tourists.",
    source: "Website"
  }
];

export const FAQS: FaqItem[] = [
  {
    question: "Main gai ho hotel mein",
    answer: "It’s a nice place, service is good. We strive to provide the best hospitality in Quetta."
  },
  {
    question: "Do you have separate family halls?",
    answer: "Yes, we offer separate family dining areas for privacy and comfort."
  },
  {
    question: "Is reservation required?",
    answer: "While walk-ins are welcome, we highly recommend reservations for weekends and dinner time (8 PM - 10 PM)."
  },
  {
    question: "Do you offer vegan options?",
    answer: "Yes, we have several vegetarian and vegan-friendly dishes like Mix Vegetables, Daal, and Salads."
  },
  {
    question: "Is there parking available?",
    answer: "Yes, we have a dedicated parking area for our guests."
  },
  {
    question: "Do you serve tea?",
    answer: "Yes, our Dudh Patti and Green Tea are customer favorites after meals."
  },
  {
    question: "What are your payment methods?",
    answer: "We accept Cash, Credit Cards, and Debit Cards."
  },
  {
    question: "Do you offer catering?",
    answer: "Yes, we offer catering for weddings and corporate events."
  },
  {
    question: "Is the meat Halal?",
    answer: "100%. We only serve fresh, Halal meat prepared according to Islamic guidelines."
  },
  {
    question: "Do you have a kids' menu?",
    answer: "Yes, we offer milder options suitable for children, including non-spicy rice and fries."
  }
];

export const POPULAR_TIMES: PopularTimeData[] = [
  { hour: "12 PM", occupancy: 30 },
  { hour: "1 PM", occupancy: 50 },
  { hour: "2 PM", occupancy: 60 },
  { hour: "3 PM", occupancy: 40 },
  { hour: "4 PM", occupancy: 20 },
  { hour: "5 PM", occupancy: 25 },
  { hour: "6 PM", occupancy: 40 },
  { hour: "7 PM", occupancy: 70 },
  { hour: "8 PM", occupancy: 90 },
  { hour: "9 PM", occupancy: 100 },
  { hour: "10 PM", occupancy: 85 },
  { hour: "11 PM", occupancy: 50 },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: 'g1', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop', category: 'Interior', caption: 'Main Dining Hall' },
  { id: 'g2', image: 'https://images.unsplash.com/photo-1547928576-a4a33237cbc3?q=80&w=800&auto=format&fit=crop', category: 'Food', caption: 'Special Mutton Rosh' },
  { id: 'g3', image: 'https://images.unsplash.com/photo-1530103862676-de3c9da59af7?q=80&w=800&auto=format&fit=crop', category: 'Events', caption: 'Birthday Celebration' },
  { id: 'g4', image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=800&auto=format&fit=crop', category: 'Interior', caption: 'Family Section' },
  { id: 'g5', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800&auto=format&fit=crop', category: 'Food', caption: 'BBQ Platter' },
  { id: 'g6', image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800&auto=format&fit=crop', category: 'Exterior', caption: 'Restaurant Front View' },
  { id: 'g7', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop', category: 'Food', caption: 'Fresh Salad Bar' },
  { id: 'g8', image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800&auto=format&fit=crop', category: 'Events', caption: 'Corporate Dinner' },
  { id: 'g9', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=800&auto=format&fit=crop', category: 'Food', caption: 'Tandoori Fish Special' },
];
