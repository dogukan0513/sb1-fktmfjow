import { Product, Review } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Meridian Silk Blazer',
    price: 299,
    originalPrice: 399,
    image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Women',
    subcategory: 'Blazers',
    description: 'Crafted from luxurious silk blend, this tailored blazer embodies modern sophistication with clean lines and a perfect fit.',
    features: ['Premium silk blend fabric', 'Tailored fit', 'Fully lined', 'Single-breasted design'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Navy', 'Black', 'Burgundy'],
    inStock: true,
    rating: 4.8,
    reviewCount: 127
  },
  {
    id: '2',
    name: 'Urban Edge Leather Jacket',
    price: 449,
    image: 'https://images.pexels.com/photos/1337477/pexels-photo-1337477.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1337477/pexels-photo-1337477.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1152994/pexels-photo-1152994.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Men',
    subcategory: 'Jackets',
    description: 'Genuine leather jacket with contemporary styling. Features asymmetrical zip closure and quilted detailing.',
    features: ['100% genuine leather', 'Asymmetrical zip', 'Quilted shoulders', 'Interior pockets'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'Brown', 'Cognac'],
    inStock: true,
    rating: 4.9,
    reviewCount: 89
  },
  {
    id: '3',
    name: 'Ethereal Flow Maxi Dress',
    price: 189,
    originalPrice: 249,
    image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Women',
    subcategory: 'Dresses',
    description: 'Flowing maxi dress in lightweight chiffon with delicate floral print. Perfect for elegant occasions.',
    features: ['Lightweight chiffon', 'Floral print', 'Adjustable straps', 'Lined bodice'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Floral Navy', 'Floral Blush', 'Floral Sage'],
    inStock: true,
    rating: 4.7,
    reviewCount: 203
  },
  {
    id: '4',
    name: 'Minimalist Oxford Shirt',
    price: 89,
    image: 'https://images.pexels.com/photos/1192609/pexels-photo-1192609.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1192609/pexels-photo-1192609.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1464625/pexels-photo-1464625.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Men',
    subcategory: 'Shirts',
    description: 'Classic oxford shirt with modern proportions. Premium cotton construction with mother-of-pearl buttons.',
    features: ['100% premium cotton', 'Mother-of-pearl buttons', 'Reinforced seams', 'Machine washable'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Light Blue', 'Navy'],
    inStock: true,
    rating: 4.6,
    reviewCount: 156
  },
  {
    id: '5',
    name: 'Artisan Knit Sweater',
    price: 159,
    image: 'https://images.pexels.com/photos/1346187/pexels-photo-1346187.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1346187/pexels-photo-1346187.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1381556/pexels-photo-1381556.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Women',
    subcategory: 'Sweaters',
    description: 'Hand-finished merino wool sweater with cable-knit detailing. Soft, warm, and timelessly elegant.',
    features: ['100% merino wool', 'Hand-finished details', 'Cable-knit texture', 'Dry clean only'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Cream', 'Charcoal', 'Forest Green'],
    inStock: true,
    rating: 4.9,
    reviewCount: 78
  },
  {
    id: '6',
    name: 'Heritage Denim Jeans',
    price: 129,
    originalPrice: 179,
    image: 'https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1598508/pexels-photo-1598508.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Men',
    subcategory: 'Jeans',
    description: 'Classic straight-fit jeans in premium Japanese denim. Features subtle fading and reinforced construction.',
    features: ['Japanese selvedge denim', 'Straight fit', 'Reinforced construction', 'Subtle fading'],
    sizes: ['28', '30', '32', '34', '36', '38'],
    colors: ['Indigo', 'Black', 'Light Wash'],
    inStock: true,
    rating: 4.8,
    reviewCount: 234
  }
];

export const reviews: Review[] = [
  {
    id: '1',
    productId: '1',
    customerName: 'Sarah M.',
    rating: 5,
    title: 'Perfect for the office',
    comment: 'The quality of this blazer exceeded my expectations. The silk blend feels luxurious and the fit is impeccable. I\'ve received so many compliments!',
    date: '2024-01-15',
    verified: true
  },
  {
    id: '2',
    productId: '1',
    customerName: 'Jennifer K.',
    rating: 5,
    title: 'Love the fit!',
    comment: 'Finally found a blazer that fits perfectly. The tailoring is excellent and it looks professional yet stylish.',
    date: '2024-01-10',
    verified: true
  },
  {
    id: '3',
    productId: '2',
    customerName: 'Michael R.',
    rating: 5,
    title: 'Amazing quality leather',
    comment: 'This jacket is worth every penny. The leather is buttery soft and the construction is solid. Already planning to buy another color.',
    date: '2024-01-12',
    verified: true
  },
  {
    id: '4',
    productId: '3',
    customerName: 'Emma L.',
    rating: 5,
    title: 'Gorgeous dress!',
    comment: 'Wore this to a wedding and received countless compliments. The fabric is beautiful and it photographs amazingly.',
    date: '2024-01-08',
    verified: true
  }
];