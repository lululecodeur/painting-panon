export type Painting = {
  id: number;
  title: string;
  medium: string;
  dimensions: string;
  price: number;
  available: boolean;
  imageUrl: string;
  category: 'portfolio' | 'shop' | 'both';
};

const paintings: Painting[] = [
  {
    id: 10,
    title: 'Strafangin',
    medium: 'Oil on panel',
    dimensions: '21 × 27 cm',
    price: 480,
    available: true,
    imageUrl: 'https://picsum.photos/seed/10/600/750',
    category: 'both',
  },
  {
    id: 20,
    title: 'Le Songe',
    medium: 'Oil on canvas',
    dimensions: '30 × 40 cm',
    price: 720,
    available: false,
    imageUrl: 'https://picsum.photos/seed/20/600/750',
    category: 'both',
  },
  {
    id: 30,
    title: 'Memento',
    medium: 'Oil on panel',
    dimensions: '18 × 24 cm',
    price: 390,
    available: true,
    imageUrl: 'https://picsum.photos/seed/30/600/750',
    category: 'shop',
  },
  {
    id: 40,
    title: 'La Veillée',
    medium: 'Oil on linen',
    dimensions: '40 × 50 cm',
    price: 950,
    available: true,
    imageUrl: 'https://picsum.photos/seed/40/600/750',
    category: 'both',
  },
  {
    id: 50,
    title: 'Cendres',
    medium: 'Oil on canvas',
    dimensions: '24 × 30 cm',
    price: 560,
    available: true,
    imageUrl: 'https://picsum.photos/seed/50/600/750',
    category: 'portfolio',
  },
];

export default paintings;
