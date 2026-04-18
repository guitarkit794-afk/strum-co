import { Product } from './types';

export const products: Product[] = [
  // Acoustic
  {
    id: 'a1',
    name: 'Cedar Top Dreadnought',
    description: 'Warm, resonant dreadnought with solid cedar top and mahogany back.',
    price: 899,
    category: 'Acoustic',
    image: 'https://images.unsplash.com/photo-1511218141440-276709d01246?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'a2',
    name: 'Grand Auditorium Spruce',
    description: 'Versatile body shape with bright spruce top and rosewood sides.',
    price: 1200,
    category: 'Acoustic',
    image: 'https://images.unsplash.com/photo-1516924911020-74ee88348334?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'a3',
    name: 'Traveling Parlor Guitar',
    description: 'Compact size with a massive voice. Perfect for the road.',
    price: 450,
    category: 'Acoustic',
    image: 'https://images.unsplash.com/photo-1550985616-10810253b84d?auto=format&fit=crop&w=800&q=80',
  },
  // Electric
  {
    id: 'e1',
    name: 'Classic Vintage S-Type',
    description: 'Three single-coil pickups and a smooth tremolo system.',
    price: 750,
    category: 'Electric',
    image: 'https://images.unsplash.com/photo-1550291652-6ea9114a47b1?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'e2',
    name: 'Modern HH Singlecut',
    description: 'High output humbuckers with a flamed maple top.',
    price: 1599,
    category: 'Electric',
    image: 'https://images.unsplash.com/photo-1485202849800-99883f360700?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'e3',
    name: 'Offset Surf Master',
    description: 'Indie vibe with soapbar pickups and unique switching.',
    price: 920,
    category: 'Electric',
    image: 'https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?auto=format&fit=crop&w=800&q=80',
  },
  // Accessories
  {
    id: 'ac1',
    name: 'Leather Padded Strap',
    description: 'Genuine leather for long playing sessions.',
    price: 45,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1525201548111-32c283b5ef21?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'ac2',
    name: 'Hard-Shell Case',
    description: 'Maximum protection for your prized instrument.',
    price: 120,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1593006526978-43899120668b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'ac3',
    name: 'Premium Nickel Strings',
    description: 'Set of 6 high-carbon steel strings for brilliant tone.',
    price: 12,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1556012018-501537ad1083?auto=format&fit=crop&w=800&q=80',
  },
];
