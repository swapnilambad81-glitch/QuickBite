import { Product, Category } from './types';
import { PlaceHolderImages } from './placeholder-images';

export const CATEGORIES: Category[] = ['All', 'Burgers', 'Pizza', 'Sushi', 'Salads', 'Desserts', 'Drinks'];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Flame Burger',
    description: 'Double beef patty with melted cheddar, jalapenos, and our secret electric sauce.',
    price: 12.99,
    category: 'Burgers',
    imageUrl: PlaceHolderImages.find(img => img.id === 'hero-burger')?.imageUrl || 'https://picsum.photos/seed/burger/600/400',
    rating: 4.8,
    reviews: 124,
    isPopular: true
  },
  {
    id: '2',
    name: 'Neon Margherita',
    description: 'Classic wood-fired pizza with buffalo mozzarella and fresh basil leaves.',
    price: 14.50,
    category: 'Pizza',
    imageUrl: PlaceHolderImages.find(img => img.id === 'item-pizza')?.imageUrl || 'https://picsum.photos/seed/pizza/600/400',
    rating: 4.6,
    reviews: 89
  },
  {
    id: '3',
    name: 'Midnight Sushi',
    description: 'Fresh salmon and avocado rolls with a hint of wasabi mayo.',
    price: 18.00,
    category: 'Sushi',
    imageUrl: PlaceHolderImages.find(img => img.id === 'item-sushi')?.imageUrl || 'https://picsum.photos/seed/sushi/600/400',
    rating: 4.9,
    reviews: 210,
    isPopular: true
  },
  {
    id: '4',
    name: 'Harvest Bowl',
    description: 'Quinoa, kale, roasted chickpeas, and tahini dressing.',
    price: 11.00,
    category: 'Salads',
    imageUrl: PlaceHolderImages.find(img => img.id === 'item-salad')?.imageUrl || 'https://picsum.photos/seed/salad/600/400',
    rating: 4.5,
    reviews: 56
  },
  {
    id: '5',
    name: 'Spicy Street Tacos',
    description: 'Three corn tortillas filled with slow-cooked pork and pineapple salsa.',
    price: 10.50,
    category: 'Burgers',
    imageUrl: PlaceHolderImages.find(img => img.id === 'item-tacos')?.imageUrl || 'https://picsum.photos/seed/tacos/600/400',
    rating: 4.7,
    reviews: 142
  },
  {
    id: '6',
    name: 'Berry Cheesecake',
    description: 'Rich and creamy New York style cheesecake with a fresh berry compote.',
    price: 8.50,
    category: 'Desserts',
    imageUrl: 'https://picsum.photos/seed/cake/600/400',
    rating: 4.8,
    reviews: 78
  }
];

export const getCart = () => {
  if (typeof window === 'undefined') return [];
  const cart = localStorage.getItem('quickbite_cart');
  return cart ? JSON.parse(cart) : [];
};

export const saveCart = (items: any[]) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem('quickbite_cart', JSON.stringify(items));
};