import { Product, Category } from './types';
import { PlaceHolderImages } from './placeholder-images';

export const CATEGORIES: Category[] = ['All', 'Snacks', 'Main Course', 'Desserts', 'Drinks'];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Special Misal Pav',
    description: 'Spicy moth bean curry topped with farsan, onions, and lemon, served with soft pav.',
    price: 120,
    category: 'Snacks',
    imageUrl: PlaceHolderImages.find(img => img.id === 'misal-pav')?.imageUrl || 'https://picsum.photos/seed/misal/600/400',
    rating: 4.9,
    reviews: 450,
    isPopular: true
  },
  {
    id: '2',
    name: 'Classic Vada Pav',
    description: 'The soul of Mumbai. Deep-fried potato dumpling inside a bread bun with spicy chutneys.',
    price: 30,
    category: 'Snacks',
    imageUrl: PlaceHolderImages.find(img => img.id === 'vada-pav')?.imageUrl || 'https://picsum.photos/seed/vadapav/600/400',
    rating: 4.8,
    reviews: 1200,
    isPopular: true
  },
  {
    id: '3',
    name: 'Puran Poli',
    description: 'Traditional sweet flatbread stuffed with a sweet lentil filling, served with pure ghee.',
    price: 150,
    category: 'Desserts',
    imageUrl: PlaceHolderImages.find(img => img.id === 'puran-poli')?.imageUrl || 'https://picsum.photos/seed/puranpoli/600/400',
    rating: 4.7,
    reviews: 320
  },
  {
    id: '4',
    name: 'Butter Pav Bhaji',
    description: 'A thick vegetable curry served with soft bread rolls, loaded with Amul butter.',
    price: 180,
    category: 'Main Course',
    imageUrl: PlaceHolderImages.find(img => img.id === 'pav-bhaji')?.imageUrl || 'https://picsum.photos/seed/pavbhaji/600/400',
    rating: 4.6,
    reviews: 890,
    isPopular: true
  },
  {
    id: '5',
    name: 'Bhajani Thalipeeth',
    description: 'Savory multi-grain pancake served with white butter and spicy yogurt.',
    price: 90,
    category: 'Main Course',
    imageUrl: PlaceHolderImages.find(img => img.id === 'thalipeeth')?.imageUrl || 'https://picsum.photos/seed/thalipeeth/600/400',
    rating: 4.5,
    reviews: 210
  },
  {
    id: '6',
    name: 'Ukadiche Modak',
    description: 'Steamed rice flour dumplings stuffed with sweet coconut and jaggery. (5 pcs)',
    price: 200,
    category: 'Desserts',
    imageUrl: PlaceHolderImages.find(img => img.id === 'modak')?.imageUrl || 'https://picsum.photos/seed/modak/600/400',
    rating: 4.9,
    reviews: 150
  },
  {
    id: '7',
    name: 'Chilled Solkadhi',
    description: 'Refreshing digestive drink made from kokum fruit and coconut milk.',
    price: 60,
    category: 'Drinks',
    imageUrl: PlaceHolderImages.find(img => img.id === 'solkadhi')?.imageUrl || 'https://picsum.photos/seed/solkadhi/600/400',
    rating: 4.8,
    reviews: 560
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