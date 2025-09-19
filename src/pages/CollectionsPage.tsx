import React, { useState } from 'react';
import { ProductCard } from '../components/ProductCard';
import { ProductModal } from '../components/ProductModal';
import { products } from '../data/products';
import { Product } from '../types';

interface CollectionsPageProps {
  onAddToCart: (product: Product, size?: string, color?: string) => void;
  favorites: Product[];
  onAddToFavorites: (product: Product) => void;
  onRemoveFromFavorites: (productId: string) => void;
  onQuickView: (product: Product) => void;
}

export const CollectionsPage: React.FC<CollectionsPageProps> = ({ 
  onAddToCart, 
  favorites, 
  onAddToFavorites, 
  onRemoveFromFavorites, 
  onQuickView 
}) => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [selectedCollection, setSelectedCollection] = useState<string>('New Arrivals');

  const collections = {
    'New Arrivals': products.slice(0, 4),
    'Best Sellers': products.filter(p => p.reviewCount > 150),
    'Sale': products.filter(p => p.originalPrice),
    'Premium Collection': products.filter(p => p.price > 200)
  };

  const openProductModal = (product: Product) => {
    setSelectedProduct(product);
    setIsProductModalOpen(true);
  };

  const closeProductModal = () => {
    setSelectedProduct(null);
    setIsProductModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative h-64 bg-gradient-to-r from-amber-600 to-amber-500 flex items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Collections</h1>
          <p className="text-lg text-amber-100 max-w-2xl">
            Curated selections that define contemporary fashion and timeless elegance
          </p>
        </div>
      </section>

      {/* Collection Navigation */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {Object.keys(collections).map((collection) => (
              <button
                key={collection}
                onClick={() => setSelectedCollection(collection)}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-colors ${
                  selectedCollection === collection
                    ? 'bg-amber-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {collection}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Collection Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">{selectedCollection}</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              {selectedCollection === 'New Arrivals' && 'Fresh styles that capture the essence of modern fashion'}
              {selectedCollection === 'Best Sellers' && 'Customer favorites that have earned their place in wardrobes worldwide'}
              {selectedCollection === 'Sale' && 'Premium pieces at exceptional prices - limited time only'}
              {selectedCollection === 'Premium Collection' && 'Luxury pieces crafted with the finest materials and attention to detail'}
            </p>
          </div>

          {collections[selectedCollection as keyof typeof collections].length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {collections[selectedCollection as keyof typeof collections].map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                  favorites={favorites}
                  onAddToFavorites={onAddToFavorites}
                  onRemoveFromFavorites={onRemoveFromFavorites}
                  onQuickView={onQuickView}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-slate-500 text-lg">No products found in this collection.</p>
            </div>
          )}
        </div>
      </section>

      {/* Featured Collections Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Explore All Collections</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Discover the full range of our carefully curated fashion collections
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.entries(collections).map(([name, items]) => (
              <div
                key={name}
                className="group cursor-pointer"
                onClick={() => setSelectedCollection(name)}
              >
                <div className="relative overflow-hidden rounded-lg mb-4">
                  <img
                    src={items[0]?.image || 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800'}
                    alt={name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <h3 className="text-white text-xl font-bold text-center">{name}</h3>
                  </div>
                </div>
                <p className="text-center text-slate-600 text-sm">
                  {items.length} items
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProductModal
        product={selectedProduct}
        isOpen={isProductModalOpen}
        onClose={closeProductModal}
        onAddToCart={onAddToCart}
      />
    </div>
  );
};