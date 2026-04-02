export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
}

export interface Comment {
  id: string;
  productId: string;
  user: string;
  text: string;
  date: string;
}

export const mockProducts: Product[] = [
  {
    id: 'p1',
    name: 'Urban Denim Jacket',
    price: 89.99,
    category: 'Outerwear',
    image: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&q=80',
    description: 'A stylish and durable denim jacket for everyday city wear.',
  },
  {
    id: 'p2',
    name: 'Classic White Tee',
    price: 24.99,
    category: 'Tops',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80',
    description: 'Premium cotton t-shirt with a relaxed fit.',
  },
  {
    id: 'p3',
    name: 'Slim Fit Chinos',
    price: 59.99,
    category: 'Bottoms',
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&q=80',
    description: 'Comfortable and versatile chinos suitable for any occasion.',
  },
  {
    id: 'p4',
    name: 'Leather Weekend Bag',
    price: 149.99,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&q=80',
    description: 'Spacious leather bag perfect for short trips and getaways.',
  },
];

export const mockComments: Comment[] = [
  {
    id: 'c1',
    productId: 'p1',
    user: 'Alex M.',
    text: 'Great jacket! Fits perfectly and looks awesome.',
    date: '2023-10-01',
  },
  {
    id: 'c2',
    productId: 'p2',
    user: 'Sarah J.',
    text: 'Super soft material. Will buy again.',
    date: '2023-10-05',
  },
];
